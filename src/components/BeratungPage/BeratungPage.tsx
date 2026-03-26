import { useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './BeratungPage.css'

export const BeratungPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="beratung-page">
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="beratung-hero">
        <div className="beratung-hero-inner">
          <span className="beratung-eyebrow">Erstgespräch</span>
          <h1 className="beratung-hero-title">
            Lass uns über deinen <span className="text-gradient">Vertrieb</span> sprechen.
          </h1>
          <p className="beratung-hero-subtitle">
            Ganz ohne Druck. Ehrlich. Direkt. Konkret. Wir analysieren gemeinsam, was bei dir gut läuft — und wo Sellerate unterstützen kann.
          </p>
          <div className="beratung-cta-group">
            <a href="#termin" className="beratung-cta-btn main">
              Termin direkt buchen
            </a>
          </div>
        </div>
      </section>

      {/* ── Philosophy ────────────────────────────────── */}
      <section className="beratung-philosophy">
        <div className="section-container">
          <div className="philosophy-grid">
            <GlassPanel className="philosophy-card">
              <div className="philosophy-icon">🤝</div>
              <h3>Auf Augenhöhe</h3>
              <p>Wir verkaufen dir nichts, was du nicht brauchst. Wenn wir nicht helfen können, sagen wir das ehrlich.</p>
            </GlassPanel>
            <GlassPanel className="philosophy-card">
              <div className="philosophy-icon">⚡</div>
              <h3>Kein Bla-Bla</h3>
              <p>In 30-60 Minuten kommen wir zum Punkt. Du gehst mit konkreten Ideen aus dem Gespräch.</p>
            </GlassPanel>
            <GlassPanel className="philosophy-card">
              <div className="philosophy-icon">⚖️</div>
              <h3>Volle Transparenz</h3>
              <p>Wir spielen mit offenen Karten. Preise und Bedingungen besprechen wir direkt im ersten Termin.</p>
            </GlassPanel>
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────── */}
      <section className="beratung-process">
        <div className="section-container">
          <div className="process-header">
            <h2 className="section-title">Was passiert im Termin?</h2>
            <p className="section-subtitle">Strukturierte Analyse statt Verkaufs-Pitch.</p>
          </div>
          
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h3>Status Quo Analyse</h3>
                <p>Wie gewinnt ihr aktuell Kunden? Wer ist eure Zielgruppe? Was sind eure Ziele für das nächste Jahr?</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h3>Reibungspunkte finden</h3>
                <p>Wo verliert ihr Zeit? Warum springen Leads ab? Wir legen den Finger in die Wunde — konstruktiv.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h3>Lösungswege skizzieren</h3>
                <p>Wir zeigen dir konkret auf, wie eine Zusammenarbeit mit Sellerate aussehen könnte und was sie bewirkt.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ────────────────────────────────────── */}
      <section className="beratung-pricing">
        <div className="section-container">
          <div className="pricing-header">
            <h2 className="section-title">Investition & Mehrwert</h2>
            <p className="section-subtitle">Transparenz ab der ersten Sekunde.</p>
          </div>

          <div className="pricing-grid">
            <GlassPanel className="pricing-card accent">
              <div className="pricing-label">Was wir liefern</div>
              <h3 className="pricing-title">Qualifizierte Termine</h3>
              <div className="pricing-value">~200 € <span className="unit">pro Termin</span></div>
              <p className="pricing-description">Wir finden und qualifizieren Leads, die wirklich Interesse an deinem Produkt haben.</p>
            </GlassPanel>

            <GlassPanel className="pricing-card">
              <div className="pricing-label">Begleitung & Coaching</div>
              <h3 className="pricing-title">Monatliche Betreuung</h3>
              <div className="pricing-value">ab 3.000 € <span className="unit">pro Monat</span></div>
              <p className="pricing-description">Wir optimieren deinen gesamten Vertriebsprozess — nachhaltig und skalierbar.</p>
            </GlassPanel>
          </div>
          
          <p className="pricing-footer-note">
            * Jedes Unternehmen ist individuell. Die exakten Preise kalkulieren wir passgenau auf Basis deiner Anforderungen.
          </p>
        </div>
      </section>

      {/* ── Booking ────────────────────────────────────── */}
      <section id="termin" className="beratung-booking">
        <div className="section-container">
          <GlassPanel className="booking-panel">
            <div className="booking-content">
              <h2>Bereit für ein ehrliches Gespräch?</h2>
              <p>Sichere dir jetzt deinen Slot im Kalender von Christian Kaizik.</p>
              
              <div className="booking-details">
                <div className="booking-detail">
                  <span className="detail-icon">📅</span>
                  <span>30 - 60 Minuten</span>
                </div>
                <div className="booking-detail">
                  <span className="detail-icon">👤</span>
                  <span>Mit Christian Kaizik (GF)</span>
                </div>
                <div className="booking-detail">
                  <span className="detail-icon">📍</span>
                  <span>Google Meet / Telefon</span>
                </div>
              </div>

              <a 
                href="https://calendly.com/christian-kaizik/erstgesprach" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="beratung-cta-btn"
              >
                Termin in den Kalender eintragen
              </a>
            </div>
            <div className="booking-image">
              <img src="/team/christian.jpg" alt="Christian Kaizik" />
            </div>
          </GlassPanel>
        </div>
      </section>
    </div>
  )
}
