import { useState, useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './VertriebsCoachingPage.css'

const foundations = [
  'Wir erstellen einen repräsentativen und professionellen Auftritt für dein Unternehmen',
  'Wir optimieren die Profile deiner Vertriebsmitarbeiter*innen',
  'Wir analysieren, welche Zielgruppen und Branchen angesprochen werden sollen',
  'Wir vernetzen die Profile u.a. mit relevanten Seiten, Gruppen und Branchenexperten',
]

const coachingContent = [
  'Wissensvermittlung für erfolgreiches (inter)agieren in den sozialen Medien',
  'Strategien effizient umsetzen',
  'Durch Automatisierungen schneller und besser mit dem Team und den Kunden kommunizieren',
  'Bedienung des CRMs und der Plattformen',
  'Praktische Beispiele in unseren Videopräsentationen',
]

const sections = [
  {
    icon: '🤝',
    title: 'Teamwork 2.0',
    subtitle: 'Vertrieb auf einem neuen Level',
    body: `In Zusammenarbeit mit dir stellen wir deinen Mitarbeitern die vielseitigen Möglichkeiten der Neukundengewinnung mit Social Selling vor.

Da jeder Mensch mitsamt seiner Arbeitsweise einzigartig ist, verzichten wir auf stundenlange, ermüdende Seminare. Stattdessen geben wir individuelle Hilfestellung — in dem Moment für Fragen zur Verfügung stehen, wenn sie auftauchen.

So entsteht Step by Step eine neue Routine. Außerdem suchen wir passende, vertriebsunterstützende Tools aus und helfen dabei, diese in euren Arbeitsalltag zu integrieren.`,
  },
  {
    icon: '🎯',
    title: '"Das glaube ich erst, wenn ich es sehe!"',
    subtitle: 'Praktische Beispiele, die überzeugen',
    body: `Hast du Mitarbeiter, die von den Vorteilen von Social Selling noch nicht überzeugt sind? Anhand von praktischen Beispielen zeigen wir, wie unschlagbar diese Art der Leadgenerierung ist.

In unseren abwechslungsreichen Präsentationen zeigen wir mit Hilfe der Filterfunktionen von XING und LinkedIn die Erfolgschancen für euer Unternehmen auf. Auch die Möglichkeiten von Workflow-Automatisierung und Auswertungen im CRM demonstrieren wir live in Videokonferenzen.

So können wir in den allermeisten Fällen letzte Zweifel ausräumen — oder der Motivation deines Teams ordentlich Wind in die Segel pusten.`,
  },
]

const faqs = [
  {
    q: 'Wie sieht der genaue Ablauf eures B2B Vertriebscoachings aus?',
    a: 'Wir analysieren zuerst eure aktuellen Vertriebsprozesse und das Social Selling-Potenzial auf Plattformen wie LinkedIn. Darauf aufbauend erstellen wir maßgeschneiderte Leitfäden für euer Team. In kurzen, interaktiven Online-Sessions trainieren wir eure Vertriebler direkt an echten Best-Practice Beispielen, anstatt sie in stundenlangen Seminaren zu überfluten.',
  },
  {
    q: 'Was kostet euer Social Selling Coaching?',
    a: 'Die Kosten richten sich stark nach der Größe eures Vertriebsteams und dem aktuellen Wissensstand. Da wir keine standardisierten Massenkurse anbieten, sondern individuelle Betreuung, besprechen wir euer Budget und die genauen Anforderungen am besten in einem unverbindlichen Erstgespräch.',
  },
  {
    q: 'Für wen ist dieses Vertriebscoaching geeignet?',
    a: 'Unser Coaching richtet sich an B2B-Unternehmen, Software-SaaS-Anbieter, IT-Dienstleister und Maschinenbauer, deren Vertriebsteams hochpreisige oder erklärungsbedürftige Produkte verkaufen. Wenn dein Team noch auf veraltete Kaltakquise setzt oder LinkedIn bisher nicht systematisch nutzt, ist das Coaching der ideale Hebel.',
  },
]

export const VertriebsCoachingPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="vc-page">

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="vc-hero">
        <div className="vc-hero-inner">
          <span className="vc-eyebrow">Leistungen</span>
          <h1 className="vc-hero-title">
            B2B Vertriebs-Coaching —{' '}
            <span className="text-gradient">DIY Social Selling</span>
          </h1>
          <p className="vc-hero-subtitle">
            Wir vermitteln dir und deinem Vertriebsteam das nötige Know-how für erfolgreiches Social Selling
            in kurzen, knackigen Online-Coachings — ohne teure Dauerbetreuung durch Agenturen. Ideal für Dienstleister und den Mittelstand.
          </p>
          <a
            className="vc-cta-btn"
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

      {/* ── Foundation Checklist ─────────────────────── */}
      <section className="vc-foundation">
        <div className="vc-section-header">
          <h2 className="vc-section-title">Die Basis, die wir gemeinsam schaffen</h2>
          <p className="vc-section-sub">
            Bevor das eigenständige Social Selling startet, legen wir zusammen das Fundament.
          </p>
        </div>
        <div className="vc-foundation-grid">
          {foundations.map((item, i) => (
            <GlassPanel key={i} className="vc-foundation-card">
              <span className="vc-check">✓</span>
              <p className="vc-foundation-text">{item}</p>
            </GlassPanel>
          ))}
        </div>
        <div className="vc-foundation-cta">
          <a
            className="vc-cta-btn"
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

      {/* ── What to expect ───────────────────────────── */}
      <section className="vc-expect">
        <div className="vc-section-header">
          <h2 className="vc-section-title">Das erwartet dich und dein Team</h2>
          <p className="vc-section-sub">In unseren Coachings</p>
        </div>
        <GlassPanel className="vc-expect-panel">
          <ul className="vc-expect-list">
            {coachingContent.map((item, i) => (
              <li key={i} className="vc-expect-item">
                <span className="vc-expect-dot" />
                {item}
              </li>
            ))}
          </ul>
        </GlassPanel>
      </section>

      {/* ── Detail Sections ──────────────────────────── */}
      <section className="vc-details">
        <div className="vc-details-grid">
          {sections.map((s, i) => (
            <GlassPanel key={i} className="vc-detail-card">
              <div className="vc-detail-icon">{s.icon}</div>
              <h3 className="vc-detail-title">{s.title}</h3>
              <p className="vc-detail-subtitle">{s.subtitle}</p>
              <p className="vc-detail-body">{s.body}</p>
              <a
                className="vc-service-cta"
                href="https://sellerate.de/beratung"
                target="_blank"
                rel="noopener noreferrer"
              >
                Erstgespräch vereinbaren →
              </a>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className="vc-faq">
        <div className="vc-section-header">
          <h2 className="vc-section-title">Häufige Fragen zum B2B Vertriebscoaching</h2>
          <p className="vc-section-sub">Antworten für deine Planung</p>
        </div>
        <div className="vc-faq-list">
          {faqs.map((item, i) => (
            <GlassPanel
              key={i}
              className={`vc-faq-item ${openFaq === i ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div className="vc-faq-question">
                <span>{item.q}</span>
                <svg
                  className="vc-faq-chevron"
                  width="20" height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              {openFaq === i && (
                <p className="vc-faq-answer">{item.a}</p>
              )}
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="vc-cta-banner">
        <GlassPanel className="vc-cta-panel">
          <h2 className="vc-cta-title">
            Du möchtest deinem Team nachhaltiges Social Selling Know-how vermitteln?
          </h2>
          <p className="vc-cta-sub">
            Buche dir jetzt einen Kennenlerntermin — wir zeigen dir, wie selbstständiges
            Social Selling für dein Team funktioniert.
          </p>
          <a
            className="vc-cta-btn"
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
