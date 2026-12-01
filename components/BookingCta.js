import {
  calendlyUrl,
  CALENDLY_BUYER,
  CALENDLY_LISTING,
  CALENDLY_SHOWING,
} from '../lib/calendly';

const PHONE = '702-222-1964';

function resolveAudience(audience) {
  switch (audience) {
    case 'seller':
      return {
        event: CALENDLY_LISTING,
        bookLabel: 'Book a Listing Consultation',
      };
    case 'showing':
      return {
        event: CALENDLY_SHOWING,
        bookLabel: 'Schedule a Showing',
      };
    case 'buyer':
      return {
        event: CALENDLY_BUYER,
        bookLabel: 'Book a Buyer Consultation',
      };
    default: {
      const _exhaustive = audience;
      void _exhaustive;
      return {
        event: CALENDLY_BUYER,
        bookLabel: 'Book a Buyer Consultation',
      };
    }
  }
}

/**
 * Engagement CTA — call + book on Calendly.
 * Plain links only (no embed).
 */
export default function BookingCta({
  audience = 'buyer',
  heading,
  body,
  placement,
}) {
  const { event, bookLabel } = resolveAudience(audience);
  const href = calendlyUrl(event, placement);

  return (
    <div className="bg-[#0A2540] text-white p-6 md:p-8 my-8 rounded-lg">
      <h3 className="text-xl md:text-2xl font-semibold mb-3">{heading}</h3>
      <p className="text-white/90 mb-6 leading-relaxed max-w-2xl">{body}</p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-5 py-3 bg-[#3A8DDE] hover:bg-[#2D7BC7] text-white font-semibold rounded-lg transition-colors"
        >
          {bookLabel}
          <span className="sr-only"> (opens Calendly in a new tab)</span>
        </a>
        <a
          href={`tel:${PHONE}`}
          className="inline-flex items-center justify-center px-5 py-3 bg-white text-[#0A2540] hover:bg-gray-100 font-semibold rounded-lg transition-colors"
        >
          Call {PHONE}
        </a>
      </div>
    </div>
  );
}
