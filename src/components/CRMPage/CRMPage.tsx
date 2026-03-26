import { useState, useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './CRMPage.css'

const services = [
  {
    icon: '🗺️',
    title: 'Welches CRM passt zu deinem Unternehmen?',
    body: `Für ein Customer Relationship Management gibt es eine schier unüberschaubare Anzahl an Möglichkeiten. Die Schwierigkeit besteht darin, in diesem Labyrinth von Angeboten die richtige Lösung zu finden.

Wir helfen dir dabei ein CRM zu finden, welches auf die Ziele deines Unternehmens ausgerichtet, effizient und unkompliziert zu handhaben ist. Schließlich soll CRM eine Bereicherung sein — keine zusätzliche Belastung.`,
  },
  {
    icon: '🏭',
    title: 'Welches CRM passt auf deine Branche?',
    body: `Ein großes CRM-Paket das alles kann — oder mehrere kleine Tools, die miteinander vernetzt sind und genau die Funktionen bieten, die dir einen unschätzbaren Vorteil bringen?

Ob HubSpot, Pipedrive, Salesforce oder ActiveCampaign: Wir setzen unsere Erfahrungen und Fähigkeiten ein um zu analysieren, was dein B2B CRM können soll, und stellen dir maßgeschneiderte Lösungen vor.`,
  },
  {
    icon: '⚙️',
    title: 'Wir haben das CRM – und jetzt?',
    body: `Ist das CRM erfolgreich eingerichtet, müssen alte Strukturen angepasst werden. Bei kleinen und mittelständischen Unternehmen bis 50 Mitarbeiter können wir schnell und erfolgsorientiert ein CRM einstellen, das die wichtigen Daten deiner Kunden abfragt.

Wir stellen einen praktischen Leitfaden für deine Mitarbeiter bereit und klären offene Fragen — denn ein CRM ist nur so gut wie das Team, das mit ihm arbeitet.`,
  },
]

const benefits = [
  { icon: '🔗', title: 'Reibungslose Abläufe', text: 'Ein richtig eingerichtetes CRM macht manuelle Prozesse überflüssig und spart deinem Team wertvolle Zeit.' },
  { icon: '📈', title: 'Skalierbarkeit', text: 'Mit dem richtigen CRM wächst dein Vertrieb mit — ohne dass Chaos entsteht.' },
  { icon: '👁️', title: 'Volle Transparenz', text: 'Du siehst jederzeit, wo deine Leads stehen und wo Potenzial liegt.' },
]

const faqs = [
  {
    q: 'Welches CRM ist das beste für Agenturen und KMU?',
    a: 'Es gibt keine "One-Size-Fits-All" Lösung. Für Agenturen, die stark auf Inbound-Marketing setzen, ist oft HubSpot die beste Wahl. Pipedrive hingegen glänzt durch seinen extrem vertriebsfokussierten, visuellen Pipeline-Ansatz, ideal für reine B2B-Sales Teams. Wir beleuchten eure Prozesse und empfehlen das System, das euren Alltag wirklich erleichtert.',
  },
  {
    q: 'Wie lange dauert die Implementierung eines neuen CRM-Systems?',
    a: 'Für kleine bis mittelständische Unternehmen (bis 50 Mitarbeiter) können wir ein schlankes CRM wie Pipedrive oft innerhalb von 2 bis 4 Wochen aufsetzen, inklusive Datenmigration und initialer Schulung. Bei komplexeren HubSpot-Projekten mit tiefgreifenden Automatisierungen planen wir in der Regel 1 bis 3 Monate.',
  },
  {
    q: 'Was kostet eine CRM Beratung und Einrichtung?',
    a: 'Die Investition hängt von der Systemgröße, der Anzahl der Nutzer und den gewünschten Automatisierungen ab. Ein einfaches Setup beginnt meist im mittleren vierstelligen Bereich. Wichtig: Ein schlecht eingerichtetes CRM kostet auf lange Sicht durch verlorene Deals und Frustration deutlich mehr als professionelle Starthilfe.',
  },
]

export const CRMPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="crm-page">

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="crm-hero">
        <div className="crm-hero-inner">
          <span className="crm-eyebrow">Leistungen</span>
          <h1 className="crm-hero-title">
            CRM Beratung &{' '}
            <span className="text-gradient">Einrichtung</span>
          </h1>
          <p className="crm-hero-subtitle">
            Wir helfen dir, das richtige CRM für dein Unternehmen zu finden, richten es ein und
            sorgen dafür, dass dein Team es erfolgreich nutzt — für mehr Effizienz und klaren Überblick.
          </p>
          <a
            className="crm-cta-btn"
            href="https://sellerate.de/beratung"
            target="_blank"
            rel="noopener noreferrer"
          >
            Beratungsgespräch vereinbaren
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────── */}
      <section className="crm-services">
        <div className="crm-section-header">
          <h2 className="crm-section-title">So begleiten wir dich</h2>
          <p className="crm-section-sub">Von der Auswahl bis zur erfolgreichen Nutzung</p>
        </div>
        <div className="crm-services-grid">
          {services.map((s, i) => (
            <GlassPanel key={i} className="crm-service-card">
              <div className="crm-service-icon">{s.icon}</div>
              <h3 className="crm-service-title">{s.title}</h3>
              <p className="crm-service-body">{s.body}</p>
              <a
                className="crm-service-cta"
                href="https://sellerate.de/beratung"
                target="_blank"
                rel="noopener noreferrer"
              >
                Beratungsgespräch vereinbaren →
              </a>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────── */}
      <section className="crm-benefits">
        <div className="crm-section-header">
          <h2 className="crm-section-title">Was du davon hast</h2>
        </div>
        <div className="crm-benefits-grid">
          {benefits.map((b, i) => (
            <GlassPanel key={i} className="crm-benefit-card">
              <span className="crm-benefit-icon">{b.icon}</span>
              <h3 className="crm-benefit-title">{b.title}</h3>
              <p className="crm-benefit-text">{b.text}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className="crm-faq">
        <div className="crm-section-header">
          <h2 className="crm-section-title">Häufige Fragen zur CRM Implementierung</h2>
          <p className="crm-section-sub">Wichtige Infos für deinen CRM Wechsel</p>
        </div>
        <div className="crm-faq-list">
          {faqs.map((item, i) => (
            <GlassPanel
              key={i}
              className={`crm-faq-item ${openFaq === i ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div className="crm-faq-question">
                <span>{item.q}</span>
                <svg
                  className="crm-faq-chevron"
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
                <p className="crm-faq-answer">{item.a}</p>
              )}
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="crm-cta-banner">
        <GlassPanel className="crm-cta-panel">
          <h2 className="crm-cta-title">Bereit für ein CRM, das wirklich zu dir passt?</h2>
          <p className="crm-cta-sub">
            Vereinbare jetzt ein kostenloses Beratungsgespräch — wir finden gemeinsam die optimale Lösung für dein Unternehmen.
          </p>
          <a
            className="crm-cta-btn"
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
