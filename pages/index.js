import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import RealScoutWidget from '../components/RealScoutWidget';
import RealScoutAdvancedSearch from '../components/RealScoutAdvancedSearch';
import RealScoutSimpleSearch from '../components/RealScoutSimpleSearch';
import RealScoutOfficeListings from '../components/RealScoutOfficeListings';
import {
  HOME_FAQS,
  HOME_META_DESCRIPTION,
  HOME_OG_IMAGE_ALT,
  HOME_PAGE_TITLE,
  HOME_PHONE,
  homeFaqSchema,
} from '../lib/homeSeo';
import { serializeJsonLd } from '../lib/serializeJsonLd';
import { calendlyUrl, CALENDLY_BUYER } from '../lib/calendly';

const CALENDLY_BUYER_URL = calendlyUrl(CALENDLY_BUYER, 'home-agent-card');
const CALENDLY_MIDPAGE_URL = calendlyUrl(CALENDLY_BUYER, 'home-midpage-cta');

export default function Home() {
  return (
    <div className="container">
      <Head>
        <title>{HOME_PAGE_TITLE}</title>
        <meta name="description" content={HOME_META_DESCRIPTION} />
        <link rel="canonical" href="https://lonemountainvistas.com/" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lonemountainvistas.com/" />
        <meta property="og:title" content={HOME_PAGE_TITLE} />
        <meta property="og:description" content={HOME_META_DESCRIPTION} />
        <meta property="og:image" content="https://lonemountainvistas.com/images/og-image.jpg" />
        <meta property="og:image:secure_url" content="https://lonemountainvistas.com/images/og-image.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={HOME_OG_IMAGE_ALT} />
        <meta property="og:site_name" content="Lone Mountain Vistas" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@LoneMountainVistas" />
        <meta name="twitter:creator" content="@LoneMountainVistas" />
        <meta name="twitter:url" content="https://lonemountainvistas.com/" />
        <meta name="twitter:title" content={HOME_PAGE_TITLE} />
        <meta name="twitter:description" content={HOME_META_DESCRIPTION} />
        <meta name="twitter:image" content="https://lonemountainvistas.com/images/og-image.jpg" />
        <meta name="twitter:image:alt" content={HOME_OG_IMAGE_ALT} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeFaqSchema) }}
        />
      </Head>
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Find Your Dream Home in
                <span className="hero-title-accent"> Lone Mountain Vistas</span>
              </h1>
              <p className="hero-subtitle">
                Mountain-view homes in northwest Las Vegas. Search current listings, then book a buyer consult
                with Dr. Jan Duffy, REALTOR®.
              </p>

              <div className="hero-cta-group">
                <Link href="/all-properties" className="hero-cta-primary">
                  Browse Properties
                </Link>
                <a
                  href={CALENDLY_BUYER_URL}
                  className="hero-cta-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Buyer Consult
                  <span className="sr-only"> (opens Calendly in a new tab)</span>
                </a>
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">Since 2008</div>
                  <div className="stat-label">Licensed</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">$127M+</div>
                  <div className="stat-label">Total Sales</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">35 Years</div>
                  <div className="stat-label">in Las Vegas</div>
                </div>
              </div>
            </div>

            <div className="hero-agent-card">
              <div className="agent-card-header">
                <div className="agent-badge">BHHS Nevada</div>
              </div>
              <div className="agent-card-content">
                <h3 className="agent-card-name">Dr. Jan Duffy</h3>
                <p className="agent-card-company">REALTOR® · License S.0197614.LLC</p>
                <p className="agent-card-role">Berkshire Hathaway HomeServices Nevada Properties</p>
                <div className="agent-card-divider"></div>
                <div className="agent-card-contact">
                  <a href={`tel:${HOME_PHONE}`} className="agent-phone">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {HOME_PHONE}
                  </a>
                  <a href="mailto:DrDuffySells@LoneMountainVistas.com" className="agent-email">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email Me
                  </a>
                  <a
                    href={CALENDLY_BUYER_URL}
                    className="agent-calendly"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Book a Buyer Consult
                    <span className="sr-only"> (opens Calendly in a new tab)</span>
                  </a>
                </div>
                <p className="agent-card-tagline">Local Expert • Global Network</p>
              </div>
            </div>
          </div>

          {/* Search Widget Section */}
          <div className="hero-search-container">
            <h2 className="hero-search-title">Start Your Property Search</h2>
            <p className="hero-search-subtitle">Search by neighborhood, city, or ZIP</p>
            <div className="flex justify-center">
              <RealScoutSimpleSearch className="hero-simple-search-widget" />
            </div>
          </div>
        </section>

        <section className="office-listings-section">
          <h2 className="listings-title">Featured Properties</h2>
          <p className="listings-lead">
            Browse active inventory near Lone Mountain, then schedule a consult when you want a private showing plan.
          </p>
          <RealScoutOfficeListings />
        </section>

        <section className="home-convert-band" aria-labelledby="home-convert-heading">
          <h2 id="home-convert-heading" className="home-convert-title">
            Ready to tour northwest Las Vegas homes?
          </h2>
          <p className="home-convert-copy">
            Call Dr. Jan Duffy at {HOME_PHONE}, or book a 30-minute buyer consultation online.
          </p>
          <div className="home-convert-actions">
            <a href={`tel:${HOME_PHONE}`} className="home-convert-primary">
              Call {HOME_PHONE}
            </a>
            <a
              href={CALENDLY_MIDPAGE_URL}
              className="home-convert-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on Calendly
              <span className="sr-only"> (opens Calendly in a new tab)</span>
            </a>
          </div>
        </section>

        <nav className="navigation">
          <h2 className="nav-title">Explore Lone Mountain</h2>
          <div className="nav-links">
            <Link href="/lone-mountain-park" className="nav-link">
              <span className="nav-link-title">Lone Mountain Regional Park</span>
              <span className="nav-link-desc">Hiking trails, summit views & desert vistas</span>
            </Link>
            <Link href="/estates-lone-mountain" className="nav-link">
              <span className="nav-link-title">The Estates at Lone Mountain</span>
              <span className="nav-link-desc">Custom homes near the park</span>
            </Link>
            <Link href="/living-lone-mountain" className="nav-link">
              <span className="nav-link-title">Living in Lone Mountain</span>
              <span className="nav-link-desc">Community guide & lifestyle</span>
            </Link>
            <Link href="/lone-mountain-vista-v" className="nav-link">
              <span className="nav-link-title">Lone Mountain Vista V</span>
              <span className="nav-link-desc">Walkable neighborhood community</span>
            </Link>
            <Link href="/all-properties" className="nav-link">
              <span className="nav-link-title">All Properties</span>
              <span className="nav-link-desc">Browse available listings</span>
            </Link>
          </div>
        </nav>

        <nav className="navigation" style={{ marginTop: '2rem' }}>
          <h2 className="nav-title">Quick Links</h2>
          <div className="nav-links">
            <Link href="/about" className="nav-link">
              <span className="nav-link-title">About Dr. Jan Duffy</span>
              <span className="nav-link-desc">Meet your real estate expert</span>
            </Link>
            <Link href="/services" className="nav-link">
              <span className="nav-link-title">Our Services</span>
              <span className="nav-link-desc">Buyer & seller services</span>
            </Link>
            <Link href="/contact" className="nav-link">
              <span className="nav-link-title">Contact Us</span>
              <span className="nav-link-desc">Get in touch today</span>
            </Link>
            <Link href="/buyers" className="nav-link">
              <span className="nav-link-title">Buyer&apos;s Guide</span>
              <span className="nav-link-desc">Home buying resources</span>
            </Link>
            <Link href="/sellers" className="nav-link">
              <span className="nav-link-title">Seller&apos;s Guide</span>
              <span className="nav-link-desc">Home selling resources</span>
            </Link>
            <Link href="/market-reports" className="nav-link">
              <span className="nav-link-title">Market Reports</span>
              <span className="nav-link-desc">Market trends & statistics</span>
            </Link>
            <Link href="/resources" className="nav-link">
              <span className="nav-link-title">Resources</span>
              <span className="nav-link-desc">Helpful tools & information</span>
            </Link>
          </div>
        </nav>

        <section className="home-faq-section" aria-labelledby="home-faq-heading">
          <h2 id="home-faq-heading" className="home-faq-title">
            Frequently Asked Questions
          </h2>
          <dl className="home-faq-list">
            {HOME_FAQS.map(({ question, answer }) => (
              <div key={question} className="home-faq-item">
                <dt className="home-faq-question">{question}</dt>
                <dd className="home-faq-answer">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 20px;
          background: linear-gradient(to bottom, #f7f9fc, #e3e8ef);
        }
        main {
          max-width: 800px;
        }
        h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #0A2540;
        }
        .tagline {
          font-size: 1.5rem;
          color: #3A8DDE;
          margin-bottom: 2rem;
        }
        .contact-info {
          margin-top: 2rem;
          padding: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          max-width: 600px;
        }
        .agent-name {
          font-size: 1.8rem;
          font-weight: 700;
          color: #0A2540;
          margin-bottom: 0.5rem;
        }
        .company-name {
          font-size: 1.1rem;
          color: #1E6BB8;
          font-weight: 600;
          margin-bottom: 0.3rem;
        }
        .team-name {
          font-size: 1rem;
          color: #666;
          margin-bottom: 1rem;
        }
        .tagline-sub {
          font-size: 1.2rem;
          color: #0A2540;
          font-weight: 500;
          margin: 1rem 0 0.5rem 0;
        }
        .expertise {
          font-size: 1rem;
          color: #059669;
          font-weight: 500;
          margin-bottom: 1.5rem;
        }
        .contact-details {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 2px solid #e3e8ef;
        }
        .contact-details p {
          margin: 0.8rem 0;
          font-size: 1.1rem;
        }
        .contact-details a {
          color: #1E6BB8;
          text-decoration: underline;
          transition: color 0.2s;
        }
        .contact-details a:hover {
          color: #155A94;
          text-decoration: underline;
        }
        .contact-details a:focus {
          outline: 2px solid #1E6BB8;
          outline-offset: 2px;
        }
        .navigation {
          margin-top: 3rem;
          margin-left: auto;
          margin-right: auto;
          width: 100%;
          max-width: 900px;
        }
        .nav-title {
          font-size: 1.8rem;
          color: #0A2540;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .nav-links {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .nav-link {
          display: block;
          padding: 1.5rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .nav-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        .nav-link-title {
          display: block;
          font-size: 1.2rem;
          font-weight: 600;
          color: #0A2540;
          margin-bottom: 0.5rem;
        }
        .nav-link-desc {
          display: block;
          font-size: 0.9rem;
          color: #666;
        }
        .search-section {
          margin-top: 3rem;
          width: 100%;
          max-width: 900px;
          padding: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .search-title {
          font-size: 1.8rem;
          color: #0A2540;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .office-listings-section {
          margin-top: 3rem;
          margin-left: auto;
          margin-right: auto;
          width: 100%;
          max-width: 1200px;
          padding: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .listings-title {
          font-size: 1.8rem;
          color: #0A2540;
          margin-bottom: 0.75rem;
          text-align: center;
        }
        .listings-lead {
          font-size: 1rem;
          color: #555;
          margin: 0 auto 1.5rem;
          max-width: 40rem;
          line-height: 1.5;
          text-align: center;
        }
        .home-convert-band {
          margin-top: 3rem;
          margin-left: auto;
          margin-right: auto;
          width: 100%;
          max-width: 900px;
          padding: 2rem;
          background: linear-gradient(135deg, #0A2540 0%, #1E6BB8 100%);
          border-radius: 12px;
          color: #fff;
          text-align: center;
        }
        .home-convert-title {
          font-size: 1.6rem;
          margin-bottom: 0.75rem;
          color: #fff;
        }
        .home-convert-copy {
          font-size: 1.05rem;
          margin: 0 auto 1.25rem;
          max-width: 36rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.92);
        }
        .home-convert-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
        }
        .home-convert-primary,
        .home-convert-secondary {
          display: inline-block;
          padding: 0.75rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.2s, background-color 0.2s;
        }
        .home-convert-primary {
          background: #fff;
          color: #0A2540;
        }
        .home-convert-primary:hover {
          transform: translateY(-1px);
          background: #f3f6fa;
        }
        .home-convert-secondary {
          background: transparent;
          color: #fff;
          border: 2px solid rgba(255, 255, 255, 0.85);
        }
        .home-convert-secondary:hover {
          transform: translateY(-1px);
          background: rgba(255, 255, 255, 0.12);
        }
        .home-faq-section {
          margin-top: 3rem;
          margin-left: auto;
          margin-right: auto;
          width: 100%;
          max-width: 900px;
          padding: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          text-align: left;
        }
        .home-faq-title {
          font-size: 1.8rem;
          color: #0A2540;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .home-faq-list {
          margin: 0;
        }
        .home-faq-item {
          margin-bottom: 1.5rem;
        }
        .home-faq-item:last-child {
          margin-bottom: 0;
        }
        .home-faq-question {
          font-size: 1.1rem;
          font-weight: 600;
          color: #0A2540;
          margin-bottom: 0.5rem;
        }
        .home-faq-answer {
          margin: 0;
          font-size: 1rem;
          color: #444;
          line-height: 1.6;
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }
        @media (max-width: 768px) {
          .nav-links {
            grid-template-columns: 1fr;
          }
          .search-section {
            padding: 1.5rem;
          }
        }
      `}</style>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen,
            Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
        }
        /* RealScout widget styles - must be global to apply to custom elements */
        .homepage-search-widget,
        .hero-simple-search-widget {
          width: 100%;
          min-height: 200px;
        }
        realscout-simple-search.homepage-search-widget,
        realscout-simple-search.hero-simple-search-widget {
          width: 100%;
          min-height: 200px;
        }
      `}</style>
    </div>
  );
}
