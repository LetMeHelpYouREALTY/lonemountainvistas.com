/**
 * Visible FAQ copy + FAQPage schema builders for engagement pages.
 * Keep answers identical to what PageFaq renders.
 */

const BUYER_FAQS = [
  {
    question: 'How do I start buying a home near Lone Mountain?',
    answer:
      'Get mortgage pre-approval, define your search criteria, then browse listings on All Properties or use the search tools on this page. Dr. Jan Duffy can guide pricing and next steps.',
  },
  {
    question: 'Can I book a private showing for a listing I like?',
    answer:
      'Yes. Use Schedule a Showing on the All Properties page, or call Dr. Jan Duffy at 702-222-1964 to arrange a tour.',
  },
  {
    question: 'How do I book a buyer consultation with Dr. Jan Duffy?',
    answer:
      'Use the Book a Buyer Consultation button on this page, or call 702-222-1964. Consultations are with Berkshire Hathaway HomeServices Nevada Properties.',
  },
];

const SELLER_FAQS = [
  {
    question: 'How do I get a market analysis for my Lone Mountain home?',
    answer:
      'Book a listing consultation with Dr. Jan Duffy for a complimentary look at recent sales, current inventory, and pricing strategy, or call 702-222-1964.',
  },
  {
    question: 'What should I do before listing my home?',
    answer:
      'Declutter, deep clean, complete obvious repairs, and improve curb appeal. Your listing consultation covers preparation priorities for your property.',
  },
  {
    question: 'How do I schedule a listing consultation?',
    answer:
      'Use the Book a Listing Consultation button on this page, or call Dr. Jan Duffy at 702-222-1964.',
  },
];

function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

module.exports = {
  BUYER_FAQS,
  SELLER_FAQS,
  buyerFaqSchema: buildFaqSchema(BUYER_FAQS),
  sellerFaqSchema: buildFaqSchema(SELLER_FAQS),
};
