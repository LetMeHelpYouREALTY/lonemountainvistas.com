/**
 * Homepage SEO copy and FAQ schema — single source of truth for
 * pages/index.js and scripts/verify-home-seo.js.
 */

const { CLIENT_PHONE } = require('./businessNap');

const HOME_PAGE_TITLE =
  'Lone Mountain Vistas | Homes in Northwest Las Vegas';

const HOME_META_DESCRIPTION =
  `Homes near Lone Mountain in northwest Las Vegas. Search listings, book a buyer consult, or call Dr. Jan Duffy, REALTOR®, at ${CLIENT_PHONE}.`;

const HOME_OG_IMAGE_ALT =
  'Lone Mountain Vistas — homes and real estate in northwest Las Vegas';

const HOME_PHONE = CLIENT_PHONE;

const HOME_FAQS = [
  {
    question: 'Where is Lone Mountain Park and what amenities does it offer?',
    answer:
      'Clark County operates Lone Mountain Park at 4425 N. Jensen St., Las Vegas, NV 89129. The park includes an equestrian arena, pickleball, basketball and tennis courts, and playgrounds.',
  },
  {
    question: 'How do I start searching for homes near Lone Mountain?',
    answer:
      'Use the property search widget on this homepage, or open the All Properties page to browse current listings in the area.',
  },
  {
    question: 'How do I book a buyer consultation with Dr. Jan Duffy?',
    answer:
      `Use the Book a Buyer Consult link in the agent card on this page, or call Dr. Jan Duffy at ${CLIENT_PHONE}.`,
  },
];

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
};

module.exports = {
  HOME_PAGE_TITLE,
  HOME_META_DESCRIPTION,
  HOME_OG_IMAGE_ALT,
  HOME_PHONE,
  HOME_FAQS,
  homeFaqSchema,
};
