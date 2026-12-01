/**
 * Visible FAQ list — pair with matching FAQPage JSON-LD in <Head>.
 */
export default function PageFaq({ faqs, heading = 'Frequently Asked Questions' }) {
  return (
    <section className="my-12 text-left" aria-labelledby="page-faq-heading">
      <h2 id="page-faq-heading" className="text-3xl font-bold text-[#0A2540] mb-6">
        {heading}
      </h2>
      <dl className="space-y-6">
        {faqs.map(({ question, answer }) => (
          <div key={question}>
            <dt className="text-lg font-semibold text-[#0A2540] mb-2">{question}</dt>
            <dd className="text-gray-700 leading-relaxed m-0">{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
