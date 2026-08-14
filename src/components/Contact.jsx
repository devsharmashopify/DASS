import { useState, useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const formRef = useRef(null)
  const [formState, setFormState] = useState({ name: '', email: '', project: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const whatsappNumber = '918126641977'
  const whatsappMessage = encodeURIComponent(
    "Hi Dev, I'm interested in working with you. My name is [Your Name] and I'd like to discuss a project."
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
  const emailUrl = 'mailto:Devsharma.shopify@gmail.com'

  const validate = (data) => {
    const newErrors = {}
    if (!data.name.trim()) newErrors.name = 'Name is required'
    if (!data.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = 'Enter a valid email'
    if (!data.project.trim()) newErrors.project = 'Tell me about your project'
    if (!data.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate(formState)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setStatus('sending')

    // Format pre-filled WhatsApp message with user's exact form entries
    const formattedMsg = encodeURIComponent(
      `*New Project Enquiry from Website*\n\n` +
      `👤 *Name:* ${formState.name}\n` +
      `📧 *Email:* ${formState.email}\n` +
      `🛠️ *Project Scope:* ${formState.project}\n\n` +
      `📝 *Message:* ${formState.message}`
    )
    const directWhatsappLink = `https://wa.me/${whatsappNumber}?text=${formattedMsg}`

    try {
      // Send via Web3Forms if key exists, otherwise redirect to WhatsApp pre-filled chat
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'ef04edd2-9fcd-49f0-b335-310f82f4c9c7',
          subject: `New Project Enquiry from ${formState.name}`,
          from_name: formState.name,
          email: formState.email,
          message: `Project Type: ${formState.project}\n\n${formState.message}`,
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormState({ name: '', email: '', project: '', message: '' })
      } else {
        // Fallback: Open pre-filled WhatsApp chat with form data
        window.open(directWhatsappLink, '_blank')
        setStatus('success')
        setFormState({ name: '', email: '', project: '', message: '' })
      }
    } catch {
      // Fallback on network/fetch error: Open pre-filled WhatsApp chat
      window.open(directWhatsappLink, '_blank')
      setStatus('success')
      setFormState({ name: '', email: '', project: '', message: '' })
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const methods = document.querySelectorAll('.contact-method')
      const form = document.querySelector('.contact-form')

      gsap.fromTo(methods, { opacity: 0, x: -30 }, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top 85%',
        },
      })

      gsap.fromTo(form, { opacity: 0, y: 30 }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top 85%',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-header">
          <span className="label">Contact</span>
          <h2 id="contact-title">Let's Build Something</h2>
          <p>WhatsApp is fastest. Form works too. I'll reply within a few hours on business days.</p>
        </header>

        <div className="contact-grid">
          <div className="contact-methods">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-method contact-whatsapp">
              <div className="method-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67-.297-.472-.404-.915-.5-.957-.099-.042-.198-.085-.298-.085-.099 0-.298.085-.298.141 0 .21.252.77.446.997.198.227.372.783.52 1.186.148.402.08.813-.077 1.087-.148.273-.297.571-.52.792zM12 4C7.582 4 4 7.582 4 12c0 2.07.733 3.976 1.96 5.467L2 22l5.533-1.533c1.49.285 3.397.46 5.467.46 4.418 0 8-3.582 8-8s-3.582-8-8-8z" />
                </svg>
              </div>
              <div className="method-content">
                <h3 className="method-title">WhatsApp (Fastest)</h3>
                <p className="method-desc">Tap to open chat (+91 8126641977). I reply within hours.</p>
                <span className="method-hint">Opens in WhatsApp →</span>
              </div>
            </a>

            <a href={emailUrl} className="contact-method contact-email">
              <div className="method-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="method-content">
                <h3 className="method-title">Email</h3>
                <p className="method-desc">Devsharma.shopify@gmail.com — good for detailed briefs.</p>
                <span className="method-hint">Opens mail client →</span>
              </div>
            </a>

            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-method contact-call">
              <div className="method-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <div className="method-content">
                <h3 className="method-title">Book a Call</h3>
                <p className="method-desc">15–20 min discovery. Tap to schedule via WhatsApp.</p>
                <span className="method-hint">Book via WhatsApp →</span>
              </div>
            </a>
          </div>

          <form ref={formRef} className="contact-form card" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="input"
                  value={formState.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  placeholder="Your name"
                  disabled={status === 'sending'}
                />
                {errors.name && <p id="name-error" className="error" role="alert">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input"
                  value={formState.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="you@business.com"
                  disabled={status === 'sending'}
                />
                {errors.email && <p id="email-error" className="error" role="alert">{errors.email}</p>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="project" className="label">What are you building?</label>
              <select
                id="project"
                name="project"
                className="input"
                value={formState.project}
                onChange={handleChange}
                aria-invalid={!!errors.project}
                aria-describedby={errors.project ? 'project-error' : undefined}
                disabled={status === 'sending'}
              >
                <option value="">Select project scope</option>
                <option value="saas">Full-Stack SaaS / Multi-Tenant OS (₹15,000–₹35,000+)</option>
                <option value="integrations">E-Commerce & Marketplace APIs (Wayfair, Shopify, Etsy)</option>
                <option value="algo-trading">Algo-Trading & WebSockets (Zerodha KiteConnect)</option>
                <option value="devtech-shopify">DevTech Shopify Custom Liquid & Speed Optimization</option>
                <option value="custom">Other Custom API / Web Architecture</option>
              </select>
              {errors.project && <p id="project-error" className="error" role="alert">{errors.project}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="message" className="label">Tell me about it</label>
              <textarea
                id="message"
                name="message"
                className="input textarea"
                value={formState.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                placeholder="What do you need? Any deadlines? Existing site / store URL?"
                disabled={status === 'sending'}
              />
              {errors.message && <p id="message-error" className="error" role="alert">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary form-submit" disabled={status === 'sending'}>
              {status === 'sending' ? (
                <>
                  <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4" />
                  </svg>
                  Sending...
                </>
              ) : status === 'success' ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Sent! I'll reply soon.
                </>
              ) : (
                'Send Message'
              )}
            </button>

            {status === 'error' && (
              <p className="form-error" role="alert">
                Something went wrong. Please try WhatsApp or email directly.
              </p>
            )}

            <p className="form-note">
              By submitting, you agree to your data being used to respond to this enquiry. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}