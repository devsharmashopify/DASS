import { useState, useRef, useLayoutEffect, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 'savicommerce',
    title: 'SAVIcommerce (formerly StockBridge)',
    subtitle: 'Flagship Multi-Tenant SaaS Commerce OS for Furniture & Home Accessories',
    category: 'Flagship Multi-Tenant SaaS',
    metrics: '🚀 Live Production • 10+ Marketplaces',
    description: 'Multi-tenant SaaS engineered for furniture suppliers to handle multi-warehouse inventory, Wayfair/Shopify/Etsy integrations, FedEx fulfillment, document generation, and AES-256 credential security.',
    tech: ['React/Vite', 'Tailwind', 'Node.js/Express', 'PostgreSQL (Supabase)', 'Redis/Bull', 'Wayfair GraphQL', 'Gemini AI', 'AES-256-CBC'],
    color: 'emerald',
    badgeText: 'FLAGSHIP PRODUCTION SAAS',
    hackathon: 'Innovate X-Idea Challenge Hackathon Finalist',
    liveClients: ['Southernskyhome', 'Liam and Lana LLC'],
    caseStudy: {
      problem: 'Furniture and home decor suppliers struggle with manual order entry, stock desynchronization across 10+ retail channels, and unsecured API credential storage.',
      architecture: [
        'Multi-Tenant PostgreSQL Architecture: Isolated schema query context with PgBouncer connection pooling on Supabase.',
        '10+ Marketplace Integrations: Wayfair GraphQL API, Shopify Admin API, Etsy OAuth2 (PKCE), WooCommerce REST, Amazon, Walmart, TikTok Shop, Overstock, Houzz, Bed Bath & Beyond.',
        'Async Queue Engine: Redis & Bull queues managing background order webhooks and inventory reconciliations.',
        'AES-256-CBC Credential Vault: Industrial-grade symmetric encryption securing vendor API tokens and secrets.',
        'Document Generation & Logistics: Automated PDF invoices, packing lists, order acknowledgements, and FedEx tracking API integration.',
        'SAVI AI Engine: Predictive inventory stock depletion forecasting and Google Gemini-powered vendor support chatbot.',
      ],
      deployment: 'Vercel (Frontend SPA) + Railway (Node.js Express Backend) with static IP allocation.',
    },
  },
  {
    id: 'dass-algo',
    title: 'DASS Automated Trading Engine',
    subtitle: 'Personal Automated Intraday Trading System on Zerodha KiteConnect',
    category: 'FinTech & WebSockets',
    metrics: '⚡ 9/21 EMA • Hard Risk Circuit Breaker',
    description: 'Autonomous intraday trading system executing 9/21 EMA crossover strategies on 15-min candles with real-time WebSocket tick streaming and hard stop-loss risk management.',
    tech: ['Python', 'KiteConnect API', 'KiteTicker WebSockets', 'PostgreSQL', 'React', 'Next.js'],
    color: 'cyan',
    badgeText: 'PERSONAL ALGO TRADER',
    caseStudy: {
      problem: 'Manual intraday trading introduces emotional bias, delayed order execution, and failure to strictly enforce daily stop-loss drawdown limits.',
      architecture: [
        'Real-Time WebSocket Engine: KiteTicker WebSockets processing live tick-by-tick market depth data.',
        'Strategy Execution Engine: Automated 9/21 Exponential Moving Average (EMA) crossover logic calculated on 15-minute candle intervals.',
        'Strict Risk Management Rules: Mandatory automated stop-loss placement, daily maximum drawdown loss caps, and instant auto-halt circuit breaker.',
        'Analytics Dashboard: Next.js + Tailwind web dashboard displaying real-time PnL, open position telemetry, and trade logs.',
      ],
      deployment: 'Local Python daemon + PostgreSQL order database + Next.js web control center.',
    },
  },
  {
    id: 'devtech-shopify',
    title: 'DevTech Shopify & Web Solutions',
    subtitle: 'Freelance Agency Servicing US, UK, Canada & Australia Merchants',
    category: 'Shopify Engineering',
    metrics: '🌐 US / UK / CA / AU Clients',
    description: 'Custom Shopify Liquid theme development, app reduction, conversion optimization, and custom webhooks for international e-commerce merchants.',
    tech: ['Shopify', 'Liquid', 'Storefront API', 'Node.js Webhooks', 'JavaScript'],
    color: 'purple',
    badgeText: 'FREELANCE AGENCY',
    caseStudy: {
      problem: 'Global D2C stores suffer from bloated 3rd-party Shopify apps, slow page load times (>4s), and poor mobile conversion rates.',
      architecture: [
        'Custom Liquid Theme Builds: Hand-coded theme components eliminating heavy 3rd-party plugin bloat to achieve 98+ Lighthouse scores.',
        'Automated Order & Shipping Webhooks: Custom Node.js webhooks firing real-time WhatsApp order notifications and tracking links.',
        'Checkout & Payment Customization: Custom COD verification widgets and international multi-currency pricing setup.',
      ],
      deployment: 'Shopify CLI + GitHub CI/CD theme deployment.',
    },
  },
  {
    id: 'nifty-ai',
    title: 'Nifty 50 AI Trading Assistant',
    subtitle: 'Real-Time Market Scanner & Technical Analysis Engine (In Development)',
    category: 'AI FinTech Concept',
    metrics: '🧠 Claude API • Angel SmartAPI',
    description: 'Intelligent market assistant scanning Nifty 50 index charts, classifying technical price patterns, and generating risk-reward analytics via Claude 3.5 Sonnet.',
    tech: ['Python', 'Claude 3.5 API', 'Angel SmartAPI', 'PostgreSQL', 'FastAPI'],
    color: 'amber',
    badgeText: 'IN DEVELOPMENT',
    caseStudy: {
      problem: 'Retail traders struggle to quickly parse multi-timeframe technical patterns and evaluate risk-reward ratios during market hours.',
      architecture: [
        'Angel SmartAPI Data Streamer: Ingesting live price feeds and volume profile data for Nifty 50 constituents.',
        'Claude API Pattern Classifier: Structured LLM prompt pipelines analyzing candlestick formations, support/resistance levels, and momentum metrics.',
      ],
      deployment: 'FastAPI microservice connected to PostgreSQL historical chart data.',
    },
  },
  {
    id: 'fitness-accountability',
    title: 'Fitness Accountability Platform',
    subtitle: 'Rollover Credit & Brand Sponsor Incentive OS (Concept Stage)',
    category: 'Web3 / Product Concept',
    metrics: '🔥 Rollover Credit Model',
    description: 'Gamified habit platform incorporating rollover fitness challenge credits and brand sponsor rewards formulated through research on WayBetter and Disha.',
    tech: ['React', 'Node.js', 'Supabase', 'Stripe API'],
    color: 'pink',
    badgeText: 'CONCEPT STAGE',
    caseStudy: {
      problem: 'Standard fitness apps lack economic stakes and tangible reward structures to prevent user drop-off after week 2.',
      architecture: [
        'Rollover Credit Model: Financial commitment mechanics where unearned daily challenge credits roll over into brand sponsor rewards.',
        'Competitor Research Baseline: Designed after in-depth breakdown of WayBetter and Disha habit mechanics.',
      ],
      deployment: 'Conceptual architecture & wireframe system.',
    },
  },
]

export default function Work() {
  const cardsRef = useRef([])
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject) return
    const handleKey = (e) => { if (e.key === 'Escape') setSelectedProject(null) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedProject])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const targets = cardsRef.current.filter(Boolean)
      gsap.set(targets, { opacity: 0, y: 35 })

      gsap.fromTo(targets, { opacity: 0, y: 35 }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.work-section',
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-header">
          <span className="label">
            <span className="label-icon">💼</span> REAL PROJECTS & CASE STUDIES
          </span>
          <h2 id="work-title">Production Systems & <span className="gradient-text">Architectural Proof.</span></h2>
          <p>Real SaaS platforms, algorithmic trading systems, and international client work. Click any project to open the deep technical case study.</p>
        </header>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <article 
              key={project.id} 
              className={`project-card card project-card-${project.color}`} 
              ref={(el) => cardsRef.current[i] = el}
            >
              <div className="project-mockup-window">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span className="dot dot-r" />
                    <span className="dot dot-y" />
                    <span className="dot dot-g" />
                  </div>
                  <span className="mockup-url">{project.badgeText}</span>
                </div>

                <div className="mockup-body">
                  <div className="mockup-badge">{project.metrics}</div>
                  {project.liveClients && (
                    <div className="live-clients-tag">
                      <span>Clients: {project.liveClients.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <h4 className="project-subtitle">{project.subtitle}</h4>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tech" aria-label="Technologies used">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="tech-tag">{t}</span>
                  ))}
                </div>

                <button 
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="project-action-btn" 
                  aria-label={`Open case study for ${project.title}`}
                >
                  <span>Read Deep Case Study →</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close modal">✕</button>

            <div className="modal-header">
              <span className="service-tier-badge highlight">{selectedProject.badgeText}</span>
              <h2 className="modal-title">{selectedProject.title}</h2>
              <p className="modal-subtitle">{selectedProject.subtitle}</p>
            </div>

            <div className="modal-body">
              {selectedProject.hackathon && (
                <div className="modal-highlight-box">
                  <strong>🏆 Hackathon Recognition:</strong> {selectedProject.hackathon}
                </div>
              )}

              {selectedProject.liveClients && (
                <div className="modal-highlight-box green">
                  <strong>🟢 Production Live Clients:</strong> {selectedProject.liveClients.join(' • ')}
                </div>
              )}

              <div className="modal-section">
                <h4>Problem & Requirement</h4>
                <p>{selectedProject.caseStudy.problem}</p>
              </div>

              <div className="modal-section">
                <h4>Technical Architecture & Features</h4>
                <ul>
                  {selectedProject.caseStudy.architecture.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {selectedProject.caseStudy.deployment && (
                <div className="modal-section">
                  <h4>Deployment & DevOps Stack</h4>
                  <p>{selectedProject.caseStudy.deployment}</p>
                </div>
              )}

              <div className="modal-tech-list">
                <strong>Tech Stack: </strong>
                {selectedProject.tech.map((t, ti) => (
                  <span key={ti} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              <a 
                href="https://wa.me/918126641977" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp"
              >
                <span>Discuss Similar Architecture on WhatsApp →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}