export default function WhatIBuild() {
  const services = [
    {
      title: 'Full-Stack SaaS & Multi-Tenant OS',
      badge: 'FLAGSHIP EXPERTISE',
      price: '₹15,000 – ₹35,000+',
      period: 'Custom Scope • Production Architecture',
      description: 'End-to-end multi-tenant SaaS development modeled on SAVIcommerce. Scalable architecture with isolated tenant schemas, connection pooling, and automated background queues.',
      features: [
        'React/Vite/Tailwind frontend + Node.js/Express backend',
        'Multi-tenant Supabase PostgreSQL architecture + PgBouncer',
        'Redis & Bull background queue for async job processing',
        'AES-256-CBC encrypted credential vault for secret keys',
        'PDF document generation (Invoices, Packing Lists, Ack)',
        'Vercel + Railway CI/CD static IP production deployment',
      ],
      cta: 'Build Full-Stack SaaS',
      popular: true,
    },
    {
      title: 'E-Commerce & Marketplace API Integrations',
      badge: 'STRONGEST SUIT',
      price: '₹12,000+',
      period: 'Bespoke Integration • Multi-Channel',
      description: 'Deep multi-channel integrations connecting custom backends directly to Wayfair GraphQL, Shopify, Etsy, WooCommerce, Amazon, Walmart, TikTok Shop, Overstock & Houzz.',
      features: [
        'Wayfair GraphQL API schema & real-time inventory sync',
        'Shopify Admin & Storefront API custom app webhooks',
        'Etsy OAuth2 (PKCE) authentication & order fulfillment',
        'FedEx tracking API & automated status webhooks',
        'Multi-warehouse inventory auto-reconciliation engine',
        'Gemini AI chatbot & stock forecasting engine embed',
      ],
      cta: 'Integrate E-Commerce APIs',
      popular: false,
    },
    {
      title: 'Algo-Trading & Real-Time WebSocket Systems',
      badge: 'FINTECH ARCHITECTURE',
      price: 'Custom Scope',
      period: 'Python + Zerodha KiteConnect',
      description: 'High-frequency algorithmic trading systems modeled on DASS Algo. Built with strict automated risk management, stop-loss protection, and real-time tick streaming.',
      features: [
        'Zerodha KiteConnect & Angel SmartAPI integration',
        'KiteTicker WebSockets for real-time tick streaming',
        'Automated 9/21 EMA crossover on 15-min candle charts',
        'Strict risk management: hard stop-loss & daily loss cap',
        'Emergency auto-halt circuit breaker engine',
        'Python backend + PostgreSQL + React/Next.js dashboard',
      ],
      cta: 'Develop Algo-Trading System',
      popular: false,
    },
    {
      title: 'Shopify Theme & Custom Liquid Coding (DevTech)',
      badge: 'DEVTECH SHOPIFY',
      price: '₹8,000 – ₹18,000',
      period: 'Global D2C Clients (US / UK / CA / AU)',
      description: 'Custom Shopify Liquid theme development and custom webhooks for international clients across North America and Europe via DevTech.',
      features: [
        'Zero-bloat custom Liquid theme coding & app removal',
        'High-converting landing pages & 98+ Lighthouse speed',
        'Automated WhatsApp order confirmation & tracking link',
        'Custom payment gateway & COD verification webhooks',
        'Shopify Hydrogen & Storefront API headless builds',
        '30-day warranty & post-launch retainer support',
      ],
      cta: 'Customize Shopify Store',
      popular: false,
    },
  ]

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-header">
          <span className="label">
            <span className="label-icon">⚡</span> CONFIDENT SERVICES
          </span>
          <h2 id="services-title">Production-Proven <span className="gradient-text">Engineering Services.</span></h2>
          <p>Built on real production systems like SAVIcommerce & DASS Algo. Battle-tested APIs, multi-tenant databases, and enterprise security.</p>
        </header>

        <div className="services-grid services-grid-2">
          {services.map((service) => (
            <article key={service.title} className={`service-card card ${service.popular ? 'popular-card' : ''}`}>
              {service.popular && (
                <div className="popular-badge">
                  <span>⚡ FLAGSHIP SUITE</span>
                </div>
              )}
              
              <div className="service-top">
                <span className={`service-tier-badge ${service.popular ? 'highlight' : ''}`}>{service.badge}</span>
                <h3 className="service-title">{service.title}</h3>
                <div className="price-wrapper">
                  <span className={`service-price ${service.popular ? 'gradient-text' : ''}`}>{service.price}</span>
                  <span className="service-period">{service.period}</span>
                </div>
              </div>

              <p className="service-desc">{service.description}</p>

              <ul className="service-features" role="list">
                {service.features.map((feature, fi) => (
                  <li key={fi}>
                    <div className="feature-check">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="https://wa.me/918126641977" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`btn ${service.popular ? 'btn-whatsapp' : 'btn-primary'} service-cta`}
              >
                <span>{service.cta}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </article>
          ))}
        </div>

        <div className="services-footer-banner">
          <div className="banner-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </div>
          <div className="banner-text">
            <span>Need custom multi-channel integration or proprietary algo trading architecture?</span>
            <a href="https://wa.me/918126641977" target="_blank" rel="noopener noreferrer" className="banner-link">
              Let's build your custom system scope →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}