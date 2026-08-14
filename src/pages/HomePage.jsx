import { Link } from 'react-router-dom'
import Hero from '../components/Hero'

export default function HomePage() {
  return (
    <div className="page-wrapper">
      <Hero />

      {/* QUICK HIGHLIGHTS SECTION */}
      <section className="services" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <div className="container">
          <header className="section-header">
            <span className="label">
              <span className="label-icon">⚡</span> HOW I CAN HELP YOU
            </span>
            <h2>Want to Explore an Idea or <span className="gradient-text">Go Live Today?</span></h2>
            <p>Whether you need a multi-tenant SaaS platform, custom marketplace API integrations, or high-speed Shopify storefronts — I turn your requirements into production-ready software.</p>
          </header>

          <div className="services-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
            <div className="service-card card popular-card">
              <span className="service-tier-badge highlight">FLAGSHIP SAAS</span>
              <h3 className="service-title">SAVIcommerce OS</h3>
              <p className="service-desc">Multi-tenant SaaS Commerce OS for furniture suppliers. Integrated with Wayfair GraphQL, Shopify, Etsy, FedEx tracking, and AES-256 credential security.</p>
              <Link to="/work" className="btn btn-whatsapp service-cta">
                <span>View SAVIcommerce Case Study →</span>
              </Link>
            </div>

            <div className="service-card card">
              <span className="service-tier-badge">FINTECH ALGO</span>
              <h3 className="service-title">DASS Algo-Trader</h3>
              <p className="service-desc">Zerodha KiteConnect automated 9/21 EMA intraday trading system with real-time WebSocket tick streaming and emergency hard circuit breakers.</p>
              <Link to="/work" className="btn btn-secondary service-cta">
                <span>View Trading Algo System →</span>
              </Link>
            </div>

            <div className="service-card card">
              <span className="service-tier-badge">DEVTECH SHOPIFY</span>
              <h3 className="service-title">Global D2C Storefronts</h3>
              <p className="service-desc">Custom Shopify Liquid theme engineering for US, UK, Canada & Australia merchants. Zero-bloat code achieving 98+ Lighthouse speed scores.</p>
              <Link to="/services" className="btn btn-secondary service-cta">
                <span>Explore Shopify Services →</span>
              </Link>
            </div>
          </div>

          <div className="services-footer-banner">
            <div className="banner-text">
              <span>Looking for dedicated multi-channel integrations or custom web architecture?</span>
              <Link to="/contact" className="banner-link">
                Get in touch for a custom scope →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
