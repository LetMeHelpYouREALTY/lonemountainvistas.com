/**
 * Verified office NAP for Lone Mountain Vistas / Dr. Jan Duffy.
 *
 * Address + hours sourced from the GBP mirror at
 * https://www.letmehelpyourealtor.com/google-business (Last Updated: January 2026)
 * and cross-checked on heyberkshire.com / sister contact pages.
 *
 * Client CTA phone stays 702-222-1964 for this site (site tracking line).
 * Do not swap to 702-500-1942 / 702-500-1955 without an explicit request.
 */

const BUSINESS_NAME = 'Lone Mountain Vistas';
const AGENT_NAME = 'Dr. Jan Duffy, REALTOR®';
const BROKERAGE_NAME = 'Berkshire Hathaway HomeServices Nevada Properties';
const LICENSE_ID = 'S.0197614.LLC';

const OFFICE_STREET = '9406 W Lake Mead Blvd, Suite 100';
const OFFICE_LOCALITY = 'Las Vegas';
const OFFICE_REGION = 'NV';
const OFFICE_POSTAL = '89134';
const OFFICE_COUNTRY = 'US';
const OFFICE_ADDRESS_LINE = `${OFFICE_STREET}, ${OFFICE_LOCALITY}, ${OFFICE_REGION} ${OFFICE_POSTAL}`;

/** Site client CTA — not the FUB/professional line. */
const CLIENT_PHONE = '702-222-1964';

const MAPS_QUERY = encodeURIComponent(OFFICE_ADDRESS_LINE);
const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAPS_QUERY}&z=15&output=embed`;
const GOOGLE_REVIEWS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Dr. Jan Duffy REALTOR Berkshire Hathaway HomeServices Nevada Properties 9406 W Lake Mead Blvd'
)}`;

const OPENING_HOURS_SPEC = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Saturday',
    opens: '10:00',
    closes: '16:00',
  },
];

const OPENING_HOURS_VISIBLE = [
  { days: 'Monday–Friday', hours: '9:00 AM – 6:00 PM' },
  { days: 'Saturday', hours: '10:00 AM – 4:00 PM' },
  { days: 'Sunday', hours: 'By appointment' },
];

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: OFFICE_STREET,
  addressLocality: OFFICE_LOCALITY,
  addressRegion: OFFICE_REGION,
  postalCode: OFFICE_POSTAL,
  addressCountry: OFFICE_COUNTRY,
};

module.exports = {
  BUSINESS_NAME,
  AGENT_NAME,
  BROKERAGE_NAME,
  LICENSE_ID,
  OFFICE_STREET,
  OFFICE_LOCALITY,
  OFFICE_REGION,
  OFFICE_POSTAL,
  OFFICE_COUNTRY,
  OFFICE_ADDRESS_LINE,
  CLIENT_PHONE,
  MAPS_SEARCH_URL,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  GOOGLE_REVIEWS_URL,
  OPENING_HOURS_SPEC,
  OPENING_HOURS_VISIBLE,
  postalAddress,
};
