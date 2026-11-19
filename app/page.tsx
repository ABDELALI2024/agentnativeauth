import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Bot, Fingerprint, LockKeyhole, Mail, Network, ShieldCheck, Sparkles, Zap } from 'lucide-react'

const useCases = [
  { icon: Bot, number: '01', title: 'Agent identity', text: 'Give every autonomous agent a verifiable identity before it ever takes action.' },
  { icon: Fingerprint, number: '02', title: 'Authentication', text: 'Establish trust between agents, users, and the systems they need to reach.' },
  { icon: ShieldCheck, number: '03', title: 'Security infrastructure', text: 'Build the foundation for access control, authorization, and safer AI at scale.' },
]

const advantages = [
  { icon: Sparkles, title: 'Own the category', text: 'A rare, exact-match name for the fast-emerging agent identity space.' },
  { icon: Network, title: 'Built for what’s next', text: 'Position your product at the intersection of AI agents, identity, and trust.' },
  { icon: Zap, title: 'Ready to activate', text: 'A clear, memorable .com that’s easy to say, share, and build a brand around.' },
]

export default async function Home({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const { sent, error } = await searchParams

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar wrap">
        <a href="#home" className="brand" aria-label="Agent Native Auth home"><span className="brand-mark"><Fingerprint size={20} /></span><span>agent<span className="brand-light">native</span></span></a>
        <a className="nav-cta" href="#contact">Inquire about this domain <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> Available for acquisition</div>
          <p className="eyebrow">THE IDENTITY LAYER FOR WHAT’S NEXT</p>
          <h1>The future of AI agent authentication <span>starts here.</span></h1>
          <p className="hero-description">The trust layer for an autonomous world begins with a name that says exactly what you’re building.</p>
          <div className="hero-actions"><a className="button button-primary" href="#contact">Make an offer <ArrowRight size={17} /></a><a className="text-link" href="#why">Explore the opportunity <ArrowDownRight size={16} /></a></div>
          <div className="hero-proof"><span className="proof-icon"><BadgeCheck size={16} /></span><span>A premium digital asset for the agentic era</span></div>
        </div>
        <div className="domain-card" aria-label="AgentNativeAuth.com is available for acquisition">
          <div className="card-orbit orbit-a" /><div className="card-orbit orbit-b" />
          <div className="domain-card-top"><span className="mini-icon"><LockKeyhole size={15} /></span><span>PREMIUM DIGITAL ASSET</span><span className="card-dots">•••</span></div>
          <div className="domain-visual"><div className="domain-glow" /><div className="domain-emblem"><Fingerprint size={38} strokeWidth={1.4} /></div><span className="domain-label">THE DOMAIN</span><p className="domain-name">AgentNative<span>Auth</span><b>.com</b></p><div className="domain-rule" /><div className="domain-status"><span className="pulse" /> Available for acquisition</div></div>
          <div className="domain-card-bottom"><span>AI <i>·</i> IDENTITY <i>·</i> TRUST</span><span>EST. FOR TOMORROW <ArrowUpRight size={13} /></span></div>
        </div>
        <div className="hero-scroll"><span /> A new layer of trust</div>
      </section>

      <section className="ticker" aria-label="Domain themes"><div className="ticker-track"><span>AI AGENT IDENTITY</span><i>✳</i><span>AUTHENTICATION</span><i>✳</i><span>TRUST INFRASTRUCTURE</span><i>✳</i><span>AI AGENT IDENTITY</span><i>✳</i><span>AUTHENTICATION</span><i>✳</i><span>TRUST INFRASTRUCTURE</span><i>✳</i></div></section>

      <section className="section wrap" id="why">
        <div className="section-heading"><div><p className="eyebrow">A NAME WITH A PURPOSE</p><h2>Make trust part of<br /><span>the architecture.</span></h2></div><p className="section-intro">As AI agents move from conversation to action, identity and access become essential infrastructure. AgentNativeAuth.com gives that future a name.</p></div>
        <div className="usecase-grid">{useCases.map(({ icon: Icon, number, title, text }) => <article className="usecase" key={number}><div className="usecase-top"><span className="usecase-icon"><Icon size={19} /></span><span>{number}</span></div><h3>{title}</h3><p>{text}</p><div className="usecase-line" /></article>)}</div>
      </section>

      <section className="statement"><div className="statement-inner wrap"><div className="statement-mark"><Fingerprint size={23} /></div><p>Every agent needs an identity.<br /><span>Every interaction needs trust.</span></p><a href="#contact" aria-label="Make an offer for AgentNativeAuth.com"><ArrowUpRight size={21} /></a></div></section>

      <section className="section benefits wrap"><div className="benefits-heading"><p className="eyebrow">THE OPPORTUNITY</p><h2>More than a domain.<br /><span>A point of view.</span></h2><p>A distinctive name for a defining category—ready for the team that will shape it.</p></div><div className="benefits-list">{advantages.map(({ icon: Icon, title, text }, index) => <article className="benefit" key={title}><div className="benefit-number">0{index + 1}</div><div className="benefit-icon"><Icon size={19} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="benefit-arrow" size={17} /></article>)}</div></section>

      <section className="contact-section" id="contact"><div className="contact-glow" aria-hidden="true" /><div className="contact-inner wrap"><div className="contact-copy"><p className="eyebrow">THE NEXT MOVE IS YOURS</p><h2>Let’s talk<br /><span>about what’s next.</span></h2><p>Have a vision for AgentNativeAuth.com? Share your offer and a few details. Every inquiry is reviewed personally.</p><div className="contact-note"><Mail size={17} /><span>Direct, confidential conversations.<br /><strong>No obligation to submit an offer.</strong></span></div></div><form className="offer-form" action="/api/offer" method="post"><div className="form-heading"><div><span>ACQUISITION INQUIRY</span><h3>Make it yours.</h3></div><span className="form-lock"><LockKeyhole size={16} /></span></div><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" placeholder="Alex Morgan" required minLength={2} maxLength={100} /><label htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /><label htmlFor="offer">Your offer <span className="optional">OPTIONAL</span></label><div className="amount-input"><span>$</span><input id="offer" name="offer" inputMode="numeric" type="number" min="1" max="1000000000" step="1" placeholder="Enter an amount" /></div><div className="hp-field" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div><button className="button button-primary form-submit" type="submit">Send inquiry <ArrowRight size={17} /></button><p className="form-privacy"><LockKeyhole size={12} /> Your details are shared only with the domain owner.</p><div className="form-status" aria-live="polite" role="status">{sent ? 'Your inquiry has been sent. We’ll be in touch soon.' : error === 'invalid' ? 'Please check your name, email, and offer amount.' : error ? 'We couldn’t send your inquiry right now. Please try again shortly.' : ''}</div></form></div></section>

      <footer className="footer wrap"><a href="#home" className="brand"><span className="brand-mark"><Fingerprint size={18} /></span><span>agent<span className="brand-light">native</span></span></a><p>Identity is the beginning of trust.</p><span>© {new Date().getFullYear()} AgentNativeAuth.com</span></footer>
    </main>
  )
}
