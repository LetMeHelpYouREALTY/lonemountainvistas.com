/**
 * Serialize JSON-LD for <script type="application/ld+json">.
 * Escapes '<' so the HTML parser cannot close the script early.
 *
 * @param {unknown} data
 * @returns {string}
 */
function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

module.exports = { serializeJsonLd };
