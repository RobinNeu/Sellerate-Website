import { useState, useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './SocialSellingPage.css'

const services = [
  {
    icon: '👤',
    title: 'Das Profil',
    subtitle: 'Dein professioneller Auftritt in den sozialen Medien',
    body: `Wir analysieren, welche Plattformen für dein Produkt oder deine Dienstleistung in Frage kommen, und erstellen einen repräsentativen, professionellen Auftritt für dein Unternehmen.\n\nDie Profile deiner Vertriebsmitarbeiter sind hierfür von immenser Wichtigkeit. Wir überarbeiten und optimieren sie gezielt — inklusive Zielgruppen, Branchen, und relevanten Verlinkungen zu Gruppen und Experten.`,
  },
  {
    icon: '🧭',
    title: 'Der Social-Selling-Kompass',
    subtitle: 'Potenzielle Kunden finden und Kontakt herstellen',
    body: `Deine potenziellen Kunden sind online und treffen Kaufentscheidungen auf Basis von Informationen aus sozialen Netzwerken. Wir geben dir einen auf dich angepassten Kompass.\n\nOb über Events, Posts, Videos oder geteilte Artikel – wir finden potenzielle Kunden anhand ihrer Bedürfnisse und Aktivitäten und zeigen dir punktgenau, wo du ansetzen kannst.`,
  },
  {
    icon: '📊',
    title: 'Übersicht & Auswertung',
    subtitle: 'Wir machen Neukundengewinnung sichtbar',
    body: `Auch die Auswertung und Überwachung des Prozesses gehört zu unseren Aufgaben. Wir bauen einen Sales-Funnel, um zu erkennen, wo Optimierungsbedarf vorhanden ist, und beraten fortwährend, um deinen Prozess der Neukundengewinnung zu verbessern.`,
  },
]

const benefits = [
  {
    icon: '⏱',
    title: 'Mehr Zeit',
    text: 'Wir befreien dich von zeitintensiven Prozessen, sodass du dich auf dein Kerngeschäft und Kundenbeziehungen konzentrieren kannst.',
  },
  {
    icon: '🏆',
    title: 'Mehr Erfolg',
    text: 'Über 70 % der Verkäufer, die Social Selling nutzen, übertreffen Mitbewerber bei der Anzahl ihrer Vertragsabschlüsse.',
  },
  {
    icon: '💎',
    title: 'Mehrwert',
    text: 'Deine Kundenbeziehungen werden nachhaltiger und wertvoller.',
  },
]

const faqs = [
  {
    q: 'Wie funktioniert B2B Leadgenerierung über Social Selling genau?',
    a: 'Bei der B2B Leadgenerierung über Social Selling identifizieren wir Entscheidungsträger deines Wunschkundenprofils (Ideal Customer Profile) direkt auf Plattformen wie LinkedIn. Statt kalter Akquise bauen wir durch gezielte Vernetzung, relevanten Content und persönliche Dialoge Vertrauen auf. Das Resultat sind qualifizierte Termine mit echten Kaufinteressenten.',
  },
  {
    q: 'Was ist der Unterschied zwischen Social Selling und Social Media Marketing?',
    a: 'Social Media Marketing zielt in der Regel auf Markenbekanntheit (Brand Awareness) und massentaugliche Reichweite ab. Social Selling hingegen ist ein direkter, 1-zu-1 Vertriebsansatz. Deine Vertriebsmitarbeiter interagieren persönlich mit konkreten Entscheidern, wodurch sich der Vertriebszyklus signifikant verkürzt und die Abschlusswahrscheinlichkeit steigt.',
  },
  {
    q: 'Lohnt sich Social Selling für Maschinenbau, IT oder komplexe Dienstleistungen?',
    a: 'Absolut. Gerade bei erklärungsbedürftigen B2B-Investitionsgütern im Maschinenbau, in der IT oder bei Unternehmensberatungen sind Vertrauen und Autorität entscheidend. Da Entscheidungsträger (Geschäftsführer, Einkäufer, IT-Leiter) heute auf Netzwerken wie LinkedIn recherchieren, können wir sie genau dort mit Expertise abholen, bevor es die Konkurrenz tut.',
  },
  {
    q: 'Welche Plattformen sind für B2B Social Selling am effektivsten?',
    a: 'Für den B2B-Vertrieb im DACH-Raum ist LinkedIn die absolute Nummer 1. Hier finden wir die höchste Dichte an Entscheidern, eine aktive Business-Community und überragende Filter- und Targeting-Möglichkeiten. XING spielt in sehr spezifischen, lokalen Nischen noch eine Rolle, unsere primäre Empfehlung lautet jedoch meistens LinkedIn.',
  },
  {
    q: 'Wie messen wir den ROI und Erfolg (KPIs) im Social Selling?',
    a: 'Wir machen deine Neukundengewinnung messbar. Zu den wichtigsten KPIs gehören: Anzahl der relevanten Profilbesuche, Annahmequote von Kontaktanfragen, generierte Erstgespräche (Valid Leads), und letztendlich die Conversion Rate vom Erstgespräch zum Vertragsabschluss. Auch der Social Selling Index (SSI) auf LinkedIn dient uns als Leitmetrik für Profilgesundheit.',
  },
]

export const SocialSellingPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="ss-page">

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="ss-hero">
        <div className="ss-hero-inner">
          <span className="ss-eyebrow">Leistungen</span>
          <h1 className="ss-hero-title">
            Leadgenerierung via{' '}
            <span className="text-gradient">Social Selling</span>
          </h1>
          <p className="ss-hero-subtitle">
            Wir finden deine potenziellen Kunden in den sozialen Netzwerken, bauen Vertrauen auf
            und liefern dir nachhaltige Neukundengewinnung — sichtbar und messbar.
          </p>
          <a
            className="ss-cta-btn"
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
        <div className="ss-hero-badge">
          <span className="ss-hero-stat">70%</span>
          <span className="ss-hero-stat-label">mehr Abschlüsse durch Social Selling</span>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────── */}
      <section className="ss-services">
        <div className="ss-section-header">
          <h2 className="ss-section-title">So arbeiten wir für dich</h2>
          <p className="ss-section-sub">Drei Säulen für systematische Neukundengewinnung</p>
        </div>
        <div className="ss-services-grid">
          {services.map((s, i) => (
            <GlassPanel key={i} className="ss-service-card">
              <div className="ss-service-icon">{s.icon}</div>
              <h3 className="ss-service-title">{s.title}</h3>
              <p className="ss-service-subtitle">{s.subtitle}</p>
              <p className="ss-service-body">{s.body}</p>
              <a
                className="ss-service-cta"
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

      {/* ── Benefits ─────────────────────────────────── */}
      <section className="ss-benefits">
        <div className="ss-section-header">
          <h2 className="ss-section-title">Was bringt dir das Ganze?</h2>
        </div>
        <div className="ss-benefits-grid">
          {benefits.map((b, i) => (
            <GlassPanel key={i} className="ss-benefit-card">
              <span className="ss-benefit-icon">{b.icon}</span>
              <h3 className="ss-benefit-title">{b.title}</h3>
              <p className="ss-benefit-text">{b.text}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className="ss-faq">
        <div className="ss-section-header">
          <h2 className="ss-section-title">Du hast Fragen zu Social Selling?</h2>
          <p className="ss-section-sub">Die häufigsten Antworten auf einen Blick</p>
        </div>
        <div className="ss-faq-list">
          {faqs.map((item, i) => (
            <GlassPanel
              key={i}
              className={`ss-faq-item ${openFaq === i ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div className="ss-faq-question">
                <span>{item.q}</span>
                <svg
                  className="ss-faq-chevron"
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
                <p className="ss-faq-answer">{item.a}</p>
              )}
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="ss-cta-banner">
        <GlassPanel className="ss-cta-panel">
          <h2 className="ss-cta-title">Bereit für mehr Leads über Social Media?</h2>
          <p className="ss-cta-sub">
            Wir zeichnen dir im Erstgespräch ein Bild davon, wie du durch Social Selling
            nachhaltig mehr Kunden gewinnen kannst.
          </p>
          <a
            className="ss-cta-btn"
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
