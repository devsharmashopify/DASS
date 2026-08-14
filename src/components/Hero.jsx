import { useRef, useLayoutEffect, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const typewriterWords = ['Website', 'Shopify Store', 'Custom Web App', 'SaaS Platform', 'Automation System']

export default function Hero() {
  const heroRef = useRef(null)
  const badgeRef = useRef(null)
  const headlineRef = useRef(null)
  const subheadRef = useRef(null)
  const ctaRef = useRef(null)
  const statsRef = useRef(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [activeTab, setActiveTab] = useState('code') // 'code' | 'benchmark'

  const [wordIndex, setWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const targetWord = typewriterWords[wordIndex]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const nextText = targetWord.slice(0, currentText.length + 1)
        setCurrentText(nextText)
        if (nextText === targetWord) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        const nextText = targetWord.slice(0, currentText.length - 1)
        setCurrentText(nextText)
        if (nextText === '') {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % typewriterWords.length)
        }
      }
    }, isDeleting ? 40 : 90)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, wordIndex])

  useLayoutEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(isReduced)

    const heroTargets = [badgeRef.current, headlineRef.current, subheadRef.current, ctaRef.current, statsRef.current].filter(Boolean)

    if (isReduced) {
      gsap.set(heroTargets, { opacity: 1, y: 0 })
      return
    }

    gsap.set(heroTargets, { opacity: 0, y: 30 })

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(badgeRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(headlineRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
      .fromTo(subheadRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform' }, '-=0.3')
      .fromTo(statsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform' }, '-=0.3')

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-glow primary-glow" />
        <div className="hero-glow cyan-glow" />
        <div className="hero-grid-mesh" />
      </div>

      <div className="hero-content container">
        <div className="hero-layout">
          <div className="hero-text">
            <div ref={badgeRef} className="hero-badge">
              <span className="badge-glow-pill">
                <span className="badge-pulse" />
                NEED A WEBSITE, APP, OR AUTOMATION?
              </span>
            </div>

            <h1 id="hero-title" ref={headlineRef} className="hero-headline">
              Want to Build & Scale Your<br />
              <span className="typewriter-wrapper">
                <span className="typewriter-text">
                  {currentText}
                  {currentText === typewriterWords[wordIndex] ? '?' : ''}
                </span>
                <span className="typewriter-cursor">|</span>
              </span>
            </h1>

            <p ref={subheadRef} className="hero-subhead">
              Whether you need an online store, a custom web application like <strong>SAVIcommerce</strong>, or automated tools for your business — I build fast, easy-to-use software tailored for your needs.
            </p>

            <div ref={ctaRef} className="hero-ctas">
              <a 
                href="https://wa.me/918126641977" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp" 
                aria-label="Message me on WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67-.297-.472-.404-.915-.5-.957-.099-.042-.198-.085-.298-.085-.099 0-.298.085-.298.141 0 .21.252.77.446.997.198.227.372.783.52 1.186.148.402.08.813-.077 1.087-.148.273-.297.571-.52.792zM12 4C7.582 4 4 7.582 4 12c0 2.07.733 3.976 1.96 5.467L2 22l5.533-1.533c1.49.285 3.397.46 5.467.46 4.418 0 8-3.582 8-8s-3.582-8-8-8z" />
                </svg>
                <span>WhatsApp Chat</span>
              </a>
              <a href="#work" className="btn btn-secondary">
                <span>Explore Work</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>

            <div ref={statsRef} className="hero-stats-grid" style={{ marginTop: '28px' }} aria-label="Key performance metrics">
              <div className="stat-card">
                <span className="stat-val gradient-text">SAVIcommerce</span>
                <span className="stat-lbl">Multi-Tenant SaaS OS</span>
              </div>
              <div className="stat-card">
                <span className="stat-val gradient-text-amber">10+ APIs</span>
                <span className="stat-lbl">Wayfair • Shopify • Etsy</span>
              </div>
              <div className="stat-card">
                <span className="stat-val gradient-text-purple">DASS Algo</span>
                <span className="stat-lbl">Zerodha Kite Trading</span>
              </div>
            </div>
          </div>

          <div className="hero-graph-wrapper" aria-hidden="true">
            <div className="hero-tech-window">
              <div className="window-bar">
                <div className="window-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <div className="window-tabs">
                  <button 
                    className={`tab-btn ${activeTab === 'code' ? 'active' : ''}`}
                    onClick={() => setActiveTab('code')}
                  >
                    <span>SAVIcommerce.js</span>
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'benchmark' ? 'active' : ''}`}
                    onClick={() => setActiveTab('benchmark')}
                  >
                    <span>Architecture</span>
                  </button>
                </div>
              </div>

              <div className="window-body">
                {activeTab === 'code' ? (
                  <div className="code-preview-container">
                    <pre className="code-block">
                      <code>
                        <span className="code-comment">// SAVIcommerce Multi-Tenant Sync Engine</span><br />
                        <span className="code-kw">const</span> <span className="code-fn">saviOS</span> = &#123;<br />
                        &nbsp;&nbsp;flagship: <span className="code-str">'SAVIcommerce SaaS'</span>,<br />
                        &nbsp;&nbsp;clients: [<span className="code-str">'Southernskyhome'</span>, <span className="code-str">'Liam&Lana'</span>],<br />
                        &nbsp;&nbsp;integrations: [<span className="code-str">'Wayfair GraphQL'</span>, <span className="code-str">'Shopify'</span>, <span className="code-str">'Etsy'</span>],<br />
                        &nbsp;&nbsp;security: <span className="code-str">'AES-256-CBC Vault'</span>,<br />
                        &nbsp;&nbsp;queues: <span className="code-str">'Redis / Bull Job Processing'</span>,<br />
                        &#125;;<br /><br />
                        <span className="code-kw">async function</span> <span className="code-fn">syncOrders</span>(tenantId) &#123;<br />
                        &nbsp;&nbsp;<span className="code-kw">await</span> wayfairGraphQL.fetchOrders(tenantId);<br />
                        &nbsp;&nbsp;<span className="code-kw">return</span> &#123; status: <span className="code-str">'SYNCED_&_DISPATCHED'</span> &#125;;<br />
                        &#125;
                      </code>
                    </pre>
                  </div>
                ) : (
                  <div className="benchmark-preview-container">
                    <div className="speed-meter-card">
                      <div className="speed-circle">
                        <span className="speed-score">99</span>
                        <span className="speed-label">LIGHTHOUSE</span>
                      </div>
                      <div className="speed-metrics-list">
                        <div className="metric-row">
                          <span>First Contentful Paint</span>
                          <span className="metric-val green">0.4s</span>
                        </div>
                        <div className="metric-row">
                          <span>Speed Index</span>
                          <span className="metric-val green">0.8s</span>
                        </div>
                        <div className="metric-row">
                          <span>SEO & Accessibility</span>
                          <span className="metric-val green">100/100</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="window-footer">
                <div className="floating-badge-pill green">
                  <span className="pill-dot green" /> 98+ Speed Score
                </div>
                <div className="floating-badge-pill cyan">
                  <span className="pill-dot cyan" /> Auto WhatsApp CRM
                </div>
                <div className="floating-badge-pill amber">
                  <span className="pill-dot amber" /> Custom APIs
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}