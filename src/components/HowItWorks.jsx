import { useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    badge: 'DISCOVERY',
    title: '15-Min Fit Call',
    description: 'We hop on a quick 15-min call or WhatsApp chat. You explain your business goals, target audience, and feature needs. No pushy sales pitch — just zero-fluff alignment.',
    tag: '⚡ Free Consultation',
  },
  {
    number: '02',
    badge: 'PROTOTYPE',
    title: 'Clickable Demo in 5 Days',
    description: 'I deliver an interactive, high-fidelity demo within a week. You see how the layout, navigation, and mobile view feel in real time before writing a single line of production code.',
    tag: '🎨 Mobile-First Demo',
  },
  {
    number: '03',
    badge: 'DEVELOPMENT',
    title: 'High-Velocity Build',
    description: 'I engineer the full system: clean React/Shopify frontend, optimized backend, webhook integrations, and database schemas. You get progress updates every few days.',
    tag: '🛠️ Clean Code & Speed',
  },
  {
    number: '04',
    badge: 'LAUNCH',
    title: 'Instant Deployment & SEO',
    description: 'Domain configuration, analytics tracking, Google Search Console indexing, schema markup, and speed audit (98+ score). Launch day is smooth and stress-free.',
    tag: '🚀 98+ Speed Score',
  },
  {
    number: '05',
    badge: 'GROWTH',
    title: '30-Day Guarantee & Support',
    description: '30 days of complimentary bug fixes and performance tweaking included. Optional monthly support retainer for new features as your business scales.',
    tag: '🛡️ Zero-Risk Warranty',
  },
]

export default function HowItWorks() {
  const cardsRef = useRef([])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const targets = cardsRef.current.filter(Boolean)
      gsap.set(targets, { opacity: 0, y: 40 })

      gsap.fromTo(targets, { opacity: 0, y: 40 }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="process-section" id="process" aria-labelledby="process-title">
      <div className="container">
        <header className="section-header">
          <span className="label">
            <span className="label-icon">🗺️</span> HOW IT WORKS
          </span>
          <h2 id="process-title">5 Steps From Concept <span className="gradient-text">To Customers.</span></h2>
          <p>A structured, transparent engineering process. You always know what is being built, when it's ready, and what comes next.</p>
        </header>

        <div className="process-timeline">
          <div className="timeline-line" />
          <div className="process-grid">
            {steps.map((step, i) => (
              <div 
                key={step.number} 
                className="process-card card" 
                ref={(el) => cardsRef.current[i] = el}
              >
                <div className="step-top">
                  <span className="step-num">{step.number}</span>
                  <span className="step-badge">{step.badge}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
                <div className="step-tag">{step.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}