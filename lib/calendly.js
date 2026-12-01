const CALENDLY_BASE = 'https://calendly.com/drjanduffy';
const UTM_SOURCE = 'lonemountainvistas.com';
const UTM_MEDIUM = 'website';

/**
 * Build a plain Calendly event URL with standard UTMs.
 * @param {'buyer-consultation-30-min' | 'listing-consultation' | 'showing'} event
 * @param {string} placement utm_content value
 */
export function calendlyUrl(event, placement) {
  const params = new URLSearchParams({
    hide_gdpr_banner: '1',
    utm_source: UTM_SOURCE,
    utm_medium: UTM_MEDIUM,
    utm_content: placement,
  });
  return `${CALENDLY_BASE}/${event}?${params.toString()}`;
}

export const CALENDLY_BUYER = 'buyer-consultation-30-min';
export const CALENDLY_LISTING = 'listing-consultation';
export const CALENDLY_SHOWING = 'showing';
