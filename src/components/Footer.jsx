import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-logo">DASS<span className="signal-dot">.</span></p>
            <p className="footer-tagline">
              Engineering multi-tenant SaaS platforms, custom e-commerce integrations, and automated algo-trading systems with zero bloat.
            </p>
            <div className="footer-social">
              <a href="https://wa.me/918126641977" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67-.297-.472-.404-.915-.5-.957-.099-.042-.198-.085-.298-.085-.099 0-.298.085-.298.141 0 .21.252.77.446.997.198.227.372.783.52 1.186.148.402.08.813-.077 1.087-.148.273-.297.571-.52.792zM12 4C7.582 4 4 7.582 4 12c0 2.07.733 3.976 1.96 5.467L2 22l5.533-1.533c1.49.285 3.397.46 5.467.46 4.418 0 8-3.582 8-8s-3.582-8-8-8z" />
                </svg>
              </a>
              <a href="mailto:Devsharma.shopify@gmail.com" aria-label="Email" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-nav-group">
            <h4>Pages</h4>
            <ul>
              <li><Link to="/services">Services & Pricing</Link></li>
              <li><Link to="/work">Projects & Case Studies</Link></li>
              <li><Link to="/process">Development Process</Link></li>
              <li><Link to="/blog">Engineering Blog</Link></li>
            </ul>
          </div>

          <div className="footer-nav-group">
            <h4>Projects</h4>
            <ul>
              <li><Link to="/work">SAVIcommerce SaaS</Link></li>
              <li><Link to="/work">DASS Algo-Trader</Link></li>
              <li><Link to="/work">DevTech Shopify</Link></li>
              <li><Link to="/work">Nifty 50 AI Scanner</Link></li>
            </ul>
          </div>

          <div className="footer-nav-group">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://wa.me/918126641977" target="_blank" rel="noopener noreferrer">WhatsApp (+91 8126641977)</a></li>
              <li><a href="mailto:Devsharma.shopify@gmail.com">Email (Devsharma.shopify@gmail.com)</a></li>
              <li><Link to="/contact">Project Enquiry Form</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">&copy; {currentYear} DASS. Built by hand with zero bloat.</p>
          <p className="footer-note">
            <Link to="/contact">Privacy</Link> · <Link to="/contact">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}