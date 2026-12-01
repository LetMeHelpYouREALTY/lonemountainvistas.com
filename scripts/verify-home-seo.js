/**
 * Live homepage SEO regression checks for lonemountainvistas.com.
 * Usage: npm run verify:home-seo [-- url]
 * Exit 0 on pass, 1 on failure.
 */

const {
  HOME_FAQS,
  HOME_META_DESCRIPTION,
  HOME_PAGE_TITLE,
  HOME_PHONE,
} = require('../lib/homeSeo');
const { OFFICE_STREET, OFFICE_POSTAL, postalAddress } = require('../lib/businessNap');

const DEFAULT_URL = 'https://lonemountainvistas.com/';
const USER_AGENT = 'Googlebot';

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`PASS: ${message}`);
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : null;
}

function extractMetaDescription(html) {
  const match =
    html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/i) ||
    html.match(/<meta\b[^>]*content="([^"]*)"[^>]*name="description"[^>]*>/i);
  return match ? match[1] : null;
}

function extractLdJsonBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    blocks.push(match[1].trim());
  }
  return blocks;
}

function findFaqPage(blocks) {
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      if (data && data['@type'] === 'FAQPage') {
        return { data, raw: block };
      }
    } catch {
      // try next block
    }
  }
  return null;
}

function findAgentGraph(blocks) {
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      const graph = data?.['@graph'];
      if (!Array.isArray(graph)) continue;
      const agent = graph.find((node) => node?.['@type'] === 'RealEstateAgent');
      if (agent) return { data, agent, raw: block };
    } catch {
      // try next block
    }
  }
  return null;
}

async function main() {
  const urlArgIndex = process.argv.indexOf('--');
  const url =
    (urlArgIndex >= 0 ? process.argv[urlArgIndex + 1] : null) ||
    process.argv[2] ||
    DEFAULT_URL;

  console.log(`Verifying ${url} as ${USER_AGENT}`);

  const response = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    redirect: 'follow',
  });

  if (!response.ok) {
    fail(`HTTP ${response.status}`);
    return;
  }

  const html = await response.text();

  const title = extractTitle(html);
  const expectedTitleLen = HOME_PAGE_TITLE.length;
  if (title === HOME_PAGE_TITLE && title.length === expectedTitleLen) {
    pass(`title (${title.length}): matches homeSeo`);
  } else {
    fail(
      `title expected ${expectedTitleLen}-char "${HOME_PAGE_TITLE}", got ${
        title ? `"${title}" (${title.length})` : 'null'
      }`
    );
  }

  const metaDesc = extractMetaDescription(html);
  const expectedMetaLen = HOME_META_DESCRIPTION.length;
  if (metaDesc === HOME_META_DESCRIPTION && metaDesc.length === expectedMetaLen) {
    pass(`meta description (${metaDesc.length}): matches homeSeo`);
  } else {
    fail(
      `meta expected ${expectedMetaLen}-char value, got ${
        metaDesc ? `"${metaDesc}" (${metaDesc.length})` : 'null'
      }`
    );
  }

  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count === 1) {
    pass('exactly one H1');
  } else {
    fail(`expected 1 H1, found ${h1Count}`);
  }

  if (html.includes(HOME_PHONE) && html.includes(`tel:${HOME_PHONE}`)) {
    pass(`phone set unchanged (${HOME_PHONE})`);
  } else {
    fail(`phone ${HOME_PHONE} / tel: link missing`);
  }

  const blocks = extractLdJsonBlocks(html);

  const agentGraph = findAgentGraph(blocks);
  if (!agentGraph) {
    fail('RealEstateAgent JSON-LD graph not found or failed to parse');
  } else if (/</.test(agentGraph.raw)) {
    fail('site JSON-LD still contains raw "<" (escape missing)');
  } else {
    pass('site JSON-LD parses with no raw "<"');
    const { agent } = agentGraph;
    if (agent.telephone === HOME_PHONE) {
      pass(`schema telephone matches CTA (${HOME_PHONE})`);
    } else {
      fail(`schema telephone expected ${HOME_PHONE}, got ${agent.telephone}`);
    }
    if (
      agent.address?.streetAddress === postalAddress.streetAddress &&
      agent.address?.postalCode === postalAddress.postalCode
    ) {
      pass(`schema address matches GBP office (${OFFICE_STREET}, ${OFFICE_POSTAL})`);
    } else {
      fail('schema address missing or does not match GBP office');
    }
    if (
      Array.isArray(agent.openingHoursSpecification) &&
      agent.openingHoursSpecification.length >= 2
    ) {
      pass('schema openingHoursSpecification present');
    } else {
      fail('schema openingHoursSpecification missing');
    }
  }

  if (!html.includes(OFFICE_STREET)) {
    fail(`visible office street missing (${OFFICE_STREET})`);
  } else {
    pass('visible office address present in HTML');
  }

  const faq = findFaqPage(blocks);
  if (!faq) {
    fail('FAQPage JSON-LD not found or failed to parse');
    return;
  }

  if (/</.test(faq.raw)) {
    fail('FAQPage JSON-LD still contains raw "<" (escape missing)');
  } else {
    pass('FAQPage JSON-LD has no raw "<"');
  }

  const entities = Array.isArray(faq.data.mainEntity) ? faq.data.mainEntity : [];
  if (entities.length === HOME_FAQS.length) {
    pass(`FAQPage has ${HOME_FAQS.length} questions`);
  } else {
    fail(`FAQPage expected ${HOME_FAQS.length} questions, got ${entities.length}`);
  }

  for (let i = 0; i < HOME_FAQS.length; i += 1) {
    const expected = HOME_FAQS[i];
    const actual = entities[i];
    const name = actual?.name;
    const text = actual?.acceptedAnswer?.text;
    const visibleQ = html.includes(expected.question);
    const visibleA = html.includes(expected.answer);

    if (name === expected.question && text === expected.answer && visibleQ && visibleA) {
      pass(`FAQ ${i + 1} JSON-LD matches visible copy`);
    } else {
      fail(`FAQ ${i + 1} mismatch (schema vs visible)`);
      if (name !== expected.question) {
        console.error(`  schema Q: ${name}`);
      }
      if (text !== expected.answer) {
        console.error(`  schema A: ${text}`);
      }
      if (!visibleQ || !visibleA) {
        console.error('  visible FAQ text missing from HTML');
      }
    }
  }

  if (process.exitCode) {
    console.error('Home SEO verification failed.');
  } else {
    console.log('Home SEO verification passed.');
  }
}

main().catch((error) => {
  fail(error.message || String(error));
});
