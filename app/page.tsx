import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Bot, Fingerprint, LockKeyhole, Mail, Network, ShieldCheck, Sparkles, Zap } from 'lucide-react'

const domainName = 'AgentNativeAuth.com'
const contactEmail = `contact@${domainName.toLowerCase()}`
const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(`Inquiry regarding ${domainName}`)}&body=${encodeURIComponent(`Hello Abdelali,\n\nI am interested in acquiring ${domainName}. Please share your pricing details and the Escrow transfer process.\n\nBest regards,`)}`

const useCases = [
  { icon: Bot, number: '01', title: 'Agent identity', text: 'Give every autonomous agent a verifiable identity before it ever takes action.' },
  { icon: Fingerprint, number: '02', title: 'Authentication', text: 'Establish trust between agents, users, and the systems they need to reach.' },
  { icon: ShieldCheck, number: '03', title: 'Security infrastructure', text: 'Build the foundation for access control, authorization, and safer AI at scale.' },
]

const advantages = [
  { icon: Sparkles, title: 'Category-relevant name', text: 'AgentNativeAuth brings together language associated with AI agents and authentication.' },
  { icon: Network, title: 'A brand direction', text: 'A domain name for a brand or product focused on AI agents, identity, and access.' },
  { icon: Zap, title: 'A .com domain', text: 'AgentNativeAuth.com is a .com domain name offered for acquisition.' },
]

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://agentnativeauth.com/#website',
      url: 'https://agentnativeauth.com/',
      name: 'AgentNativeAuth.com',
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': 'https://agentnativeauth.com/#webpage',
      url: 'https://agentnativeauth.com/',
      name: 'AgentNativeAuth.com — AI Agent Identity Domain for Acquisition',
      description: 'AgentNativeAuth.com is a domain name offered for acquisition, suited to a brand or product focused on AI agent identity, authentication, authorization, or security. The domain itself is not an authentication service.',
      isPartOf: { '@id': 'https://agentnativeauth.com/#website' },
      about: [
        { '@type': 'Thing', name: 'AI agent identity' },
        { '@type': 'Thing', name: 'AI agent authentication' },
        { '@type': 'Thing', name: 'Agent authorization' },
        { '@type': 'Thing', name: 'Agentic AI security' },
        { '@type': 'Thing', name: 'Domain name acquisition' },
      ],
      inLanguage: 'en',
    },
    {
      '@type': 'Organization',
      '@id': 'https://agentnativeauth.com/#organization',
      name: 'AgentNativeAuth.com',
      url: 'https://agentnativeauth.com/',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'domain acquisitions',
        email: 'contact@agentnativeauth.com',
        availableLanguage: 'en',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://agentnativeauth.com/#faq',
      url: 'https://agentnativeauth.com/#faq',
      isPartOf: { '@id': 'https://agentnativeauth.com/#webpage' },
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is AgentNativeAuth.com?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AgentNativeAuth.com is a domain name offered for acquisition. It is suited to a brand or product working on AI agent identity, authentication, or authorization; the domain itself is not an authentication service.',
          },
        },
        {
          '@type': 'Question',
          name: 'What does AI agent authentication mean?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AI agent authentication is the process of verifying which software agent or workload is requesting access. Autonomous agent authentication may use machine-to-machine credentials or other workload identity mechanisms, depending on the system.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are authentication and authorization different?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Authentication verifies an agent’s identity. Authorization determines which tools, data, or actions that verified agent is permitted to access.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is agentic AI security?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Agentic AI security includes the controls used to identify agents, authenticate requests, and apply authorization policies. AI identity management can also cover how agent credentials and permissions are issued, updated, and revoked.',
          },
        },
      ],
    },
  ],
}

export default function Home() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar wrap">
        <a href="#home" className="brand" aria-label="Agent Native Auth home"><span className="brand-mark"><Fingerprint size={20} /></span><span>Agent<span className="brand-light">NativeAuth.com</span></span></a>
        <a className="nav-cta" href="#contact">Inquire about this domain <ArrowUpRight size={15} /></a>
      </header>

      <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> Available for acquisition</div>
          <p className="eyebrow">A DOMAIN NAME OFFERED FOR ACQUISITION</p>
          <h1>A name for AI agent identity <span>and authentication.</span></h1>
          <p className="hero-description">AgentNativeAuth.com is a domain name that may suit a brand or product focused on identity and access for autonomous software. The domain itself is not an authentication service.</p>
          <div className="hero-actions"><a className="button button-primary" href="#contact">Make an offer <ArrowRight size={17} /></a><a className="text-link" href="#why">Explore the opportunity <ArrowDownRight size={16} /></a></div>
          <div className="hero-proof"><span className="proof-icon"><BadgeCheck size={16} /></span><span>A domain name for the agent identity space</span></div>
        </div>
        <div className="domain-card" aria-label="AgentNativeAuth.com is available for acquisition">
          <div className="card-orbit orbit-a" /><div className="card-orbit orbit-b" />
          <div className="domain-card-top"><span className="mini-icon"><LockKeyhole size={15} /></span><span>DOMAIN NAME OFFERING</span><span className="card-dots">•••</span></div>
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

      <section className="section faq-section wrap" id="faq" aria-labelledby="faq-title"><div className="faq-heading"><p className="eyebrow">CLEAR ANSWERS</p><h2 id="faq-title">AI agent identity, <span>explained.</span></h2><p>Core terms behind the AgentNativeAuth.com domain and the category it represents.</p></div><div className="faq-list"><details><summary>What is AgentNativeAuth.com?</summary><p>AgentNativeAuth.com is a domain name offered for acquisition. It is suited to a brand or product working on AI agent identity, authentication, or authorization; the domain itself is not an authentication service.</p></details><details><summary>What does AI agent authentication mean?</summary><p>AI agent authentication is the process of verifying which software agent or workload is requesting access. Autonomous agent authentication may use machine-to-machine credentials or other workload identity mechanisms, depending on the system.</p></details><details><summary>How are authentication and authorization different?</summary><p>Authentication verifies an agent&apos;s identity. Authorization determines which tools, data, or actions that verified agent is permitted to access.</p></details><details><summary>What is agentic AI security?</summary><p>Agentic AI security includes the controls used to identify agents, authenticate requests, and apply authorization policies. AI identity management can also cover how agent credentials and permissions are issued, updated, and revoked.</p></details></div></section>

      <section className="contact-section" id="contact"><div className="contact-glow" aria-hidden="true" /><div className="contact-inner wrap"><div className="contact-copy"><p className="eyebrow">THE NEXT MOVE IS YOURS</p><h2>Let’s talk<br /><span>about what’s next.</span></h2><p>Interested in AgentNativeAuth.com? Reach out directly to discuss the domain and your offer.</p><div className="contact-note"><Mail size={17} /><span>Direct, confidential conversations.<br /><strong>No forms. No obligation.</strong></span></div></div><div className="direct-contact"><div className="direct-contact-top"><span className="direct-contact-icon"><Mail size={19} /></span><span>DIRECT DOMAIN INQUIRIES</span></div><p className="direct-contact-label">Email us directly</p><a className="direct-email" href={mailtoHref}>{contactEmail}</a><div className="direct-contact-rule" /><p className="direct-contact-detail">For acquisition offers and questions about AgentNativeAuth.com.</p><a className="button button-primary direct-contact-button" href={mailtoHref}>Email about this domain <ArrowUpRight size={16} /></a><p className="escrow-note"><ShieldCheck size={14} aria-hidden="true" /><span>Secure domain transfer available via Escrow.com (buyer protection &amp; safe handover).</span></p></div></div></section>

      </main>
      <footer className="footer wrap"><a href="#home" className="brand"><span className="brand-mark"><Fingerprint size={18} /></span><span>Agent<span className="brand-light">NativeAuth.com</span></span></a><p>Identity is the beginning of trust.</p><span>© {new Date().getFullYear()} AgentNativeAuth.com</span></footer>
    </div>
  )
}
