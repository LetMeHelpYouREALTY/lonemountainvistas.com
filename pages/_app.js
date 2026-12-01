import Head from 'next/head';
import Script from 'next/script';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights as VercelSpeedInsights } from '@vercel/speed-insights/next';
import '../styles/globals.css';
import Navbar from '../components/Navbar';
import {
  AGENT_NAME,
  BROKERAGE_NAME,
  BUSINESS_NAME,
  CLIENT_PHONE,
  LICENSE_ID,
  MAPS_DIRECTIONS_URL,
  MAPS_SEARCH_URL,
  OFFICE_ADDRESS_LINE,
  OPENING_HOURS_SPEC,
  OPENING_HOURS_VISIBLE,
  postalAddress,
} from '../lib/businessNap';
import { serializeJsonLd } from '../lib/serializeJsonLd';

// RealScout Agent ID - Update this with your actual RealScout agent encoded ID
const REALSCOUT_AGENT_ID = "QWdlbnQtMjI1MDUw";

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RealEstateAgent',
      '@id': 'https://lonemountainvistas.com/#agent',
      name: AGENT_NAME,
      url: 'https://lonemountainvistas.com',
      telephone: CLIENT_PHONE,
      address: postalAddress,
      openingHoursSpecification: OPENING_HOURS_SPEC,
      areaServed: { '@type': 'Place', name: 'Lone Mountain, Las Vegas, NV' },
      memberOf: { '@type': 'Organization', name: BROKERAGE_NAME },
      identifier: { '@type': 'PropertyValue', name: 'Nevada real estate license', value: LICENSE_ID },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://lonemountainvistas.com/#website',
      name: BUSINESS_NAME,
      url: 'https://lonemountainvistas.com',
      publisher: { '@id': 'https://lonemountainvistas.com/#agent' },
    },
  ],
};

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Preconnect to external domains for faster resource loading */}
        <link rel="preconnect" href="https://em.realscout.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteSchema) }}
        />
      </Head>

      {/* RealScout Widget Script - Loaded with lazy strategy to improve initial page load */}
      <Script
        src="https://em.realscout.com/widgets/realscout-web-components.umd.js"
        strategy="lazyOnload"
        type="module"
      />
      <Script
        id="fub-widget-tracker"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
        }}
      />
      <style jsx global>{`
        realscout-office-listings {
          --rs-listing-divider-color: #0e64c8;
          width: 100%;
        }
        realscout-advanced-search {
          --rs-as-button-text-color: #ffffff;
          --rs-as-background-color: #ffffff;
          --rs-as-button-color: #4a90e2;
          --rs-as-widget-width: 500px !important;
        }
        realscout-simple-search {
          --rs-ss-font-primary-color: #000000;
          --rs-ss-searchbar-border-color: #8b572a;
          --rs-ss-box-shadow: 0 10px 15px -3px #0000001a;
          --rs-ss-widget-width: 500px !important;
        }
      `}</style>

      <Navbar />
            <div className="pt-16 lg:pt-20">
        <Component {...pageProps} />
      </div>
      <footer className="bg-[#0A2540] text-gray-300 text-sm text-center py-6 px-4">
        <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME} · {AGENT_NAME}</p>
        <p className="mt-1">
          {BROKERAGE_NAME} since September 2008 · License {LICENSE_ID}
        </p>
        <p className="mt-2">
          <a href={`tel:${CLIENT_PHONE}`} className="underline hover:text-white">
            {CLIENT_PHONE}
          </a>
          {' · '}
          {OFFICE_ADDRESS_LINE}
        </p>
        <p className="mt-1">
          {OPENING_HOURS_VISIBLE.map(({ days, hours }) => `${days}: ${hours}`).join(' · ')}
        </p>
        <p className="mt-2 space-x-3">
          <a href={`tel:${CLIENT_PHONE}`} className="underline hover:text-white">
            Call
          </a>
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            Directions
          </a>
          <a
            href={MAPS_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            View Google Reviews
          </a>
        </p>
      </footer>
      <VercelAnalytics />
      <VercelSpeedInsights />
    </>
  );
}

export default MyApp;
