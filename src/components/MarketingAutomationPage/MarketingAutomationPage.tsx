import { useState, useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './MarketingAutomationPage.css'

const contentServices = [
  'Content-Strategie',
  'Contenterstellung',
  'Erstellung eines Redaktionsplans',
  'GIF-, Bilder-, Meme- und Videoerstellung',
  'Themenfindung',
]

const automationFaqs = [
  {
    q: 'Was sind die besten Marketing Automation Tools für den Mittelstand?',
    a: 'Für B2B-Unternehmen im Mittelstand empfehlen wir häufig HubSpot, ActiveCampaign oder Pardot (Salesforce). Welches Tool das beste ist, hängt davon ab, ob der Fokus auf komplexen E-Mail-Drip-Kampagnen, tiefgreifender CRM-Integration oder purem Inbound-Marketing liegt.',
  },
  {
    q: 'Wie automatisiere ich meine B2B Leadgenerierung effektiv?',
    a: 'Indem man Lead-Magneten (Whitepapers, Kalkulatoren) mit cleveren E-Mail-Workflows verknüpft. Sobald ein Interessent interagiert, wird sein Profil angereichert (Lead Scoring). Bei einem bestimmten Wert übergibt die Automation den Lead nahtlos und "warm" an dein Vertriebsteam.',
  },
  {
    q: 'Wie lange dauert es, Marketing Automation Prozesse einzurichten?',
    a: 'Die technische Implementierung eines Tools dauert oft nur wenige Tage. Die wahre Arbeit steckt in der Strategie, den Funnels und der Contenterstellung. Rechne mit 4 bis 8 Wochen, bis die ersten vollständig automatisierten Lead-Journeys live gehen.',
  },
  {
    q: 'Welche Tools nutzt ihr für Webentwicklung und Landingpages?',
    a: 'Da wir Marketing Automation nahtlos in Webseiten integrieren müssen, nutzen wir häufig flexible und zukunftssichere Plattformen wie WordPress in Kombination mit modernen Frontend-Frameworks, je nach Anforderung deines Projekts.',
  },
]

const automationSteps = [
  { icon: '💡', title: 'Konzeption', text: 'Wir nehmen uns Zeit, um uns den aktuellen Stand deiner Abläufe anzuschauen.' },
  { icon: '📋', title: 'Planung', text: 'In gemeinsamen Meetings erstellen wir eine passende Strategie.' },
  { icon: '🛠️', title: 'Entwicklung', text: 'Die richtigen Tools werden gesucht und identifiziert.' },
  { icon: '🔌', title: 'Integration', text: 'Alle ausgesuchten Marketing-Tools werden in deinen Workflow integriert.' },
]

export const MarketingAutomationPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="ma-page">

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="ma-hero">
        <div className="ma-hero-inner">
          <span className="ma-eyebrow">Leistungen</span>
          <h1 className="ma-hero-title">
            Content, Web &{' '}
            <span className="text-gradient">Marketing Automation</span>
          </h1>
          <p className="ma-hero-subtitle">
            Keine Zeit für die technische Umsetzung? Wir optimieren deinen gesamten Online-Auftritt
            und übernehmen Content-Entwicklung, Webentwicklung und Marketing Automation für dich.
          </p>
          <a
            className="ma-cta-btn"
            href="https://sellerate.de/beratung"
            target="_blank"
            rel="noopener noreferrer"
          >
            Erstgespräch vereinbaren
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </section>

      {/* ── Content Development ──────────────────────── */}
      <section className="ma-content-dev">
        <div className="ma-two-col">
          <div className="ma-col-text">
            <span className="ma-label">01</span>
            <h2 className="ma-col-title">Content-Entwicklung</h2>
            <p className="ma-col-sub">Strategie und Umsetzung</p>
            <p className="ma-col-body">
              Wir bieten professionelle Unterstützung in der gesamten Content-Wertschöpfungskette —
              von der Strategie über die Erstellung bis hin zur Planung und Veröffentlichung.
            </p>
            <a className="ma-service-cta" href="https://sellerate.de/beratung" target="_blank" rel="noopener noreferrer">
              Erstgespräch vereinbaren →
            </a>
          </div>
          <GlassPanel className="ma-col-card">
            <ul className="ma-checklist">
              {contentServices.map((item, i) => (
                <li key={i} className="ma-checklist-item">
                  <span className="ma-check">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </GlassPanel>
        </div>
      </section>

      {/* ── Web Development ──────────────────────────── */}
      <section className="ma-webdev">
        <div className="ma-section-header">
          <span className="ma-label">02</span>
          <h2 className="ma-section-title">Webentwicklung</h2>
          <p className="ma-section-sub">
            Du brauchst eine Landingpage, eine Website oder möchtest deine bestehende Website optimieren?
            Unser Designer Tariq und unsere Texterin Alexandra setzen sich mit dir zusammen und erstellen
            alles nach deinen Vorstellungen — du wirst parallel immer auf dem neuesten Stand gebracht.
          </p>
        </div>

        {/* FAQ */}
        <div className="ma-faq-list">
          {automationFaqs.map((item, i) => (
            <GlassPanel
              key={i}
              className={`ma-faq-item ${openFaq === i ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div className="ma-faq-question">
                <span>{item.q}</span>
                <svg className="ma-faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              {openFaq === i && (
                <p className="ma-faq-answer">{item.a}</p>
              )}
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── Marketing Automation ─────────────────────── */}
      <section className="ma-automation">
        <div className="ma-section-header">
          <span className="ma-label">03</span>
          <h2 className="ma-section-title">Marketing Automation</h2>
          <p className="ma-section-sub">
            Wenn du Marketing-Automation-Tools in deine Abläufe integrierst, können sie deinen gesamten
            Marketingprozess optimieren. So generierst du mehr Leads, gewinnst mehr Kunden — und dein Team
            gewinnt Zeit für andere Aufgaben.
          </p>
        </div>
        <div className="ma-steps-grid">
          {automationSteps.map((s, i) => (
            <GlassPanel key={i} className="ma-step-card">
              <div className="ma-step-number">0{i + 1}</div>
              <div className="ma-step-icon">{s.icon}</div>
              <h3 className="ma-step-title">{s.title}</h3>
              <p className="ma-step-text">{s.text}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="ma-cta-banner">
        <GlassPanel className="ma-cta-panel">
          <h2 className="ma-cta-title">Keine Zeit für die technische Umsetzung?</h2>
          <p className="ma-cta-sub">
            Wir übernehmen Content-Entwicklung, Webentwicklung und Marketing Automation für dich —
            damit du dich auf dein Kerngeschäft konzentrieren kannst.
          </p>
          <a
            className="ma-cta-btn"
            href="https://sellerate.de/beratung"
            target="_blank"
            rel="noopener noreferrer"
          >
            Jetzt kostenloses Erstgespräch buchen
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </GlassPanel>
      </section>

    </div>
  )
}
