import { Link } from 'react-router-dom'

const services = [
  { number: '01', title: 'Shopify & e-commerce', description: 'Custom storefronts, wholesale pricing, Shopify apps and native mobile commerce. Built around the way your business actually sells.', tags: ['Shopify', 'B2B / B2C', 'Mobile apps'] },
  { number: '02', title: 'Software & SaaS', description: 'Purpose-built web applications, dashboards and scalable backends that turn complex workflows into simple tools.', tags: ['React', 'Node.js', 'API design'] },
  { number: '03', title: 'Automation & integrations', description: 'Connect inventory, orders, marketplaces and business systems to reduce manual work and keep data in sync.', tags: ['Inventory', 'Marketplaces', 'Workflows'] },
]
const projects = [
  { label: 'COMMERCE PLATFORM', title: 'Multi-channel Commerce OS', description: 'A central workspace for managing inventory, orders and operational workflows across online sales channels.', tags: ['SaaS', 'Marketplace APIs'], type: 'commerce' },
  { label: 'MOBILE COMMERCE · IN DEVELOPMENT', title: 'Wholesale Mobile Experience', description: 'Mobile-first catalog, account, cart and wholesale shopping workflows integrated with Shopify.', tags: ['React Native', 'Shopify'], type: 'mobile' },
  { label: 'SHOPIFY APP · IN DEVELOPMENT', title: 'Wholesale Pricing Tools', description: 'Merchant-facing pricing, customer eligibility and wholesale storefront controls for flexible B2B programs.', tags: ['Shopify apps', 'Pricing logic'], type: 'pricing' },
  { label: 'PERSONAL ENGINEERING PROJECT', title: 'Market Data & Trading Tools', description: 'Experiments in real-time market data, analysis dashboards and rule-based automation.', tags: ['Python', 'Data systems'], type: 'data' },
]
function Illustration({ type }) {
  return (
    <div className={'pf-illustration pf-' + type} aria-hidden="true">
      <div className="pf-mock-top"><i /><i /><i /><span>{type === 'mobile' ? 'Mobile commerce' : type === 'pricing' ? 'Wholesale rules' : type === 'data' ? 'Market analytics' : 'Commerce workspace'}</span></div>
      {type === 'mobile' ? <div className="pf-phone"><div className="pf-phone-head">Discover</div><div className="pf-phone-image" /><div className="pf-phone-lines"><b /><b /></div><div className="pf-phone-button">Browse catalog</div></div>
      : type === 'pricing' ? <div className="pf-rules">{['Volume tier', 'Wholesale tier', 'Designer tier'].map((x, i) => <div key={x}><span>{x}</span><b>{['Rule 01','Rule 02','Rule 03'][i]}</b></div>)}</div>
      : type === 'data' ? <div className="pf-bars">{[35,64,42,72,49,80,62,92,70,87,73,96].map((h,i) => <i key={i} style={{height:h+'%'}} />)}</div>
      : <div className="pf-board"><div className="pf-board-side"><b /> <b /> <b /> <b /></div><div className="pf-board-main"><div className="pf-board-stats"><b>Orders</b><b>Inventory</b><b>Channels</b></div><div className="pf-board-table">{[1,2,3,4].map(n=><div key={n}><i/><i/><i/></div>)}</div></div></div>}
    </div>
  )
}
export default function HomePage() {
  return (
    <div className="pf-home">
      <section className="pf-hero container">
        <div className="pf-intro">
          <div className="pf-eyebrow"><span className="pf-dot" /> INDEPENDENT SOFTWARE DEVELOPER</div>
          <p className="pf-name">Hi, I'm Dev Sharma.</p>
          <h1>I build software that makes <em>business work better.</em></h1>
          <p className="pf-lead">Full-stack development, Shopify commerce, mobile apps and automation. I connect technology with real business needs, from the first idea to working software.</p>
          <div className="pf-actions"><Link className="pf-primary" to="/work">Explore my work <span aria-hidden="true">↗</span></Link><Link className="pf-secondary" to="/contact">Let's talk <span aria-hidden="true">→</span></Link></div>
          <div className="pf-meta"><span>Based in India</span><span>Remote collaboration</span><span>Business-first engineering</span></div>
        </div>
        <div className="pf-hero-art" aria-label="Illustration of how I connect commerce, software and automation">
          <div className="pf-art-caption"><span>DASS / SYSTEMS THINKING</span><span>01 — 03</span></div>
          <div className="pf-art-grid"><div className="pf-art-card"><span className="pf-art-icon">01</span><strong>Commerce</strong><small>Shopify · Marketplaces · Mobile</small></div><div className="pf-art-connector" aria-hidden="true">↓</div><div className="pf-art-center"><span>DESIGN • BUILD • CONNECT</span><strong>Software that<br/>works together.</strong></div><div className="pf-art-bottom"><div className="pf-art-card"><span className="pf-art-icon">02</span><strong>Systems</strong><small>APIs · Data · SaaS</small></div><div className="pf-art-card"><span className="pf-art-icon">03</span><strong>Automation</strong><small>Workflows · Inventory · Ops</small></div></div></div>
          <div className="pf-art-footer"><span className="pf-dot"/> Built around real workflows, not just features.</div>
        </div>
      </section>
      <section className="pf-section pf-services container" aria-labelledby="pf-services">
        <div className="pf-section-heading"><div><span className="pf-kicker">01 / WHAT I DO</span><h2 id="pf-services">Practical engineering.<br/>Real business problems.</h2></div><Link to="/services" className="pf-textlink">All services & pricing ↗</Link></div>
        <div className="pf-services-grid">{services.map(s => <article className="pf-service-card" key={s.title}><span className="pf-number">{s.number} /</span><h3>{s.title}</h3><p>{s.description}</p><div className="pf-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
      </section>
      <section className="pf-section pf-work container" aria-labelledby="pf-work">
        <div className="pf-section-heading"><div><span className="pf-kicker">02 / SELECTED WORK</span><h2 id="pf-work">Ideas turned into systems.</h2><p>Projects spanning commerce, native apps, integrations and engineering experiments. Illustrations are conceptual previews, not live customer data.</p></div><Link to="/work" className="pf-textlink">View project portfolio ↗</Link></div>
        <div className="pf-project-grid">{projects.map(p => <article className="pf-project" key={p.title}><Illustration type={p.type}/><div className="pf-project-body"><span className="pf-kicker">{p.label}</span><h3>{p.title}</h3><p>{p.description}</p><div className="pf-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div></article>)}</div>
      </section>
      <section className="pf-section pf-about container" aria-labelledby="pf-about">
        <div className="pf-about-card"><div><span className="pf-kicker">03 / ABOUT ME</span><h2 id="pf-about">A developer who understands operations.</h2></div><div><p>I work at the intersection of software and commerce. My experience includes Shopify store development, marketplace workflows, warehouse inventory, order processing, API integrations and internal business tools. I enjoy solving the messy problems between systems and making them easier for people to use.</p><p>My approach is straightforward: understand the workflow, build a focused solution, test it with real scenarios and improve it through feedback.</p><Link to="/process" className="pf-textlink">See how I work ↗</Link></div></div>
      </section>
      <section className="pf-contact container"><div className="pf-contact-box"><span className="pf-kicker">04 / LET'S BUILD</span><h2>Have a problem worth solving?</h2><p>Tell me what you're working on. We can explore the right solution together.</p><Link className="pf-primary" to="/contact">Start a conversation ↗</Link><a className="pf-secondary" href="https://wa.me/918126641977" target="_blank" rel="noopener noreferrer">WhatsApp →</a></div></section>
    </div>
  )
}

