import { useState, useEffect } from 'react'

const blogPosts = [
  {
    id: 'savicommerce-architecture',
    title: 'Architecting SAVIcommerce: Multi-Tenant PostgreSQL on Supabase with Redis/Bull Queues',
    category: 'SaaS Architecture',
    readTime: '6 min read',
    date: 'August 2026',
    excerpt: 'How I engineered a multi-tenant SaaS OS for furniture suppliers handling Wayfair GraphQL, Shopify, Etsy, FedEx logistics, and AES-256-CBC credential security.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Supabase', 'Redis', 'Wayfair API'],
    content: {
      introduction: 'Building SAVIcommerce required designing a multi-tenant architecture where multiple furniture and home decor suppliers (like Southernskyhome and Liam & Lana) could connect their Wayfair, Shopify, Etsy, and WooCommerce seller accounts without cross-tenant data leakage or performance bottlenecks.',
      sections: [
        {
          heading: '1. Multi-Tenant Database Isolation',
          text: 'Rather than running separate database instances per supplier, we utilized Supabase PostgreSQL with schema-based multi-tenancy. Every database query passes through a tenant context middleware verifying JWT bearer claims against row-level security (RLS) policies.',
        },
        {
          heading: '2. Wayfair GraphQL & Marketplace Sync Engine',
          text: 'Wayfair uses a complex GraphQL schema for inventory updates and order fulfillment. To prevent rate limits when syncing across 10+ marketplaces (Amazon, Walmart, TikTok Shop, Overstock, Houzz), we offloaded all external API dispatches to a Bull queue powered by Redis on Railway.',
        },
        {
          heading: '3. AES-256-CBC Credential Vault',
          text: 'Security was critical. Vendor API credentials for Wayfair, Etsy OAuth2 PKCE, and Shopify Admin access tokens are encrypted before storage using AES-256-CBC with tenant-derived initialization vectors (IV).',
        },
        {
          heading: '4. AI Stock Predictor & Document Generation',
          text: 'Using Google Gemini API, SAVIcommerce provides real-time stock depletion warnings based on historical sales velocity and generates instant PDF Invoices, Packing Lists, and Order Acknowledgements.',
        },
      ],
    },
  },
  {
    id: 'dass-algo-zerodha',
    title: 'Automating 9/21 EMA Strategy on Zerodha KiteConnect WebSockets & Python',
    category: 'Algo-Trading & FinTech',
    readTime: '5 min read',
    date: 'July 2026',
    excerpt: 'Building DASS — a personal automated intraday trading system with real-time KiteTicker WebSocket streaming, 15-min candle EMA crossovers, and fail-safe risk management.',
    tags: ['Python', 'Zerodha KiteConnect', 'WebSockets', 'PostgreSQL', 'Next.js'],
    content: {
      introduction: 'DASS was built to remove emotional bias and execution latency from intraday index trading. By connecting directly to Zerodha KiteConnect API and streaming live market depth ticks over WebSockets, the engine operates continuously during market hours.',
      sections: [
        {
          heading: '1. Live WebSocket Telemetry (KiteTicker)',
          text: 'The core telemetry loop uses Python KiteTicker WebSockets to listen to tick-by-tick price feeds for Nifty index options and underlying futures. Ticks are buffered in memory and aggregated into 15-minute OHLC candle structures.',
        },
        {
          heading: '2. 9/21 EMA Crossover Algorithm',
          text: 'When the 9-period Exponential Moving Average crosses above the 21-period EMA on confirmed 15-minute candle closes, buy signals are dispatched to the KiteConnect API with precise limit order parameters.',
        },
        {
          heading: '3. Fail-Safe Risk Management & Circuit Breaker',
          text: 'Risk control is hardcoded into the execution core. Every order places a synchronized stop-loss order. If daily total loss hits the predefined daily drawdown cap, an emergency auto-halt circuit breaker immediately cancels all pending orders and halts trading for the remainder of the session.',
        },
      ],
    },
  },
  {
    id: 'shopify-speed-optimization',
    title: 'Zero-Bloat Shopify Liquid Optimization: Achieving 98+ Lighthouse Speed',
    category: 'Shopify Performance',
    readTime: '4 min read',
    date: 'June 2026',
    excerpt: 'How DevTech optimizes international D2C storefronts (US/UK/CA/AU) by auditing render-blocking scripts, replacing heavy 3rd-party apps with native Liquid, and using custom webhooks.',
    tags: ['Shopify', 'Liquid', 'Storefront API', 'Performance', 'Webhooks'],
    content: {
      introduction: 'Many Shopify merchants fall into the trap of installing 15+ apps for popups, social proof, and WhatsApp chat — dropping mobile Lighthouse scores below 35/100 and destroying ad conversion rates.',
      sections: [
        {
          heading: '1. Audit & App Removal',
          text: 'By auditing network payloads, we identify render-blocking scripts injected by heavy apps and replace them with native, lightweight Liquid code and asynchronous vanillajs snippets.',
        },
        {
          heading: '2. Automated Order & Shipping Webhooks',
          text: 'Instead of paying monthly fees for notification apps, we set up direct Node.js webhooks listening to Shopify order/creation and fulfillment events, sending real-time WhatsApp order tracking updates to customers instantly.',
        },
      ],
    },
  },
  {
    id: 'wayfair-graphql-integration',
    title: 'Integrating Wayfair GraphQL API: OAuth2 PKCE, Sync Engine & Error Resilience',
    category: 'API Engineering',
    readTime: '7 min read',
    date: 'May 2026',
    excerpt: 'Technical breakdown of building resilient enterprise e-commerce API integrations with Wayfair, Etsy, and WooCommerce REST APIs.',
    tags: ['GraphQL', 'API Integrations', 'Wayfair', 'Node.js', 'Express'],
    content: {
      introduction: 'E-commerce API integrations require handling rate limits, network retries, and GraphQL pagination gracefully so vendor inventory remains perfectly synchronized across sales channels.',
      sections: [
        {
          heading: '1. GraphQL Schema & Rate Limit Buffering',
          text: 'Wayfair GraphQL API requires batched queries and backoff strategies when fetching large inventory catalogs. We implemented exponential backoff retries using Redis job locks.',
        },
        {
          heading: '2. Multi-Marketplace Reconciliations',
          text: 'When an item sells on Wayfair, SAVIcommerce immediately broadcasts inventory updates to Shopify, Etsy, Amazon, and Walmart simultaneously within 1.2 seconds.',
        },
      ],
    },
  },
]

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    if (!selectedPost) return
    const handleKey = (e) => { if (e.key === 'Escape') setSelectedPost(null) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedPost])

  return (
    <div className="page-wrapper subpage-wrapper">
      <section className="services" aria-labelledby="blog-title">
        <div className="container">
          <header className="section-header">
            <span className="label">
              <span className="label-icon">📝</span> ENGINEERING LOGS & ARTICLES
            </span>
            <h2 id="blog-title">System Architecture & <span className="gradient-text">Engineering Insights.</span></h2>
            <p>Deep dives into multi-tenant SaaS design, Zerodha KiteConnect algo trading, Wayfair GraphQL integrations, and high-performance web optimization.</p>
          </header>

          <div className="services-grid services-grid-2">
            {blogPosts.map((post) => (
              <article key={post.id} className="service-card card" style={{ height: '100%' }}>
                <div className="service-top">
                  <span className="service-tier-badge highlight">{post.category} • {post.readTime}</span>
                  <h3 className="service-title" style={{ fontSize: '20px', margin: '10px 0 6px' }}>{post.title}</h3>
                  <span className="service-period">{post.date}</span>
                </div>

                <p className="service-desc" style={{ flex: 1, marginBottom: '20px' }}>{post.excerpt}</p>

                <div className="project-tech" style={{ marginBottom: '24px' }}>
                  {post.tags.map((t, ti) => (
                    <span key={ti} className="tech-tag">{t}</span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="btn btn-secondary service-cta"
                  style={{ width: '100%' }}
                >
                  <span>Read Full Engineering Log →</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLE READER MODAL */}
      {selectedPost && (
        <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPost(null)} aria-label="Close modal">✕</button>

            <div className="modal-header">
              <span className="service-tier-badge highlight">{selectedPost.category} • {selectedPost.readTime}</span>
              <h2 className="modal-title" style={{ fontSize: '24px' }}>{selectedPost.title}</h2>
              <span className="service-period">{selectedPost.date}</span>
            </div>

            <div className="modal-body" style={{ lineHeight: '1.7' }}>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '24px', fontStyle: 'italic' }}>
                "{selectedPost.content.introduction}"
              </p>

              {selectedPost.content.sections.map((sec, idx) => (
                <div key={idx} className="modal-section">
                  <h4 style={{ color: 'var(--signal)', fontSize: '15px', marginBottom: '8px' }}>{sec.heading}</h4>
                  <p>{sec.text}</p>
                </div>
              ))}

              <div className="modal-tech-list" style={{ marginTop: '24px' }}>
                <strong>Technologies & APIs: </strong>
                {selectedPost.tags.map((t, ti) => (
                  <span key={ti} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="modal-footer" style={{ marginTop: '32px' }}>
              <a 
                href="https://wa.me/918126641977" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp"
              >
                <span>Discuss This Architecture on WhatsApp →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
