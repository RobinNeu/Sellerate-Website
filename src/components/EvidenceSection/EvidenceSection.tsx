import { GlassPanel } from '../GlassPanel/GlassPanel'
import './EvidenceSection.css'

export const EvidenceSection = () => {
  return (
    <section id="usecases" className="evidence-section">
      {/* Headline "Use Cases" entfernt */}
      <GlassPanel className="case-study-container">
        <div className="case-study-bg"></div>
        <div className="case-study-content">
          <div className="case-study-badge">Case Study</div>
          <h3 className="case-study-title">Maschinenbauer aus Baden-Württemberg</h3>
          <p className="case-study-text">
            Der Vertrieb war gut besetzt, aber nicht durchgehend ausgelastet.
            Gemeinsam haben wir eine Zielkundenliste aufgebaut und Signale über Dealfront
            definiert. Wir sprechen neue Fertigungsleiter an, die in den letzten 90 Tagen
            ihren Job in der Lebensmittelindustrie begonnen haben.
            So legen wir für diesen Kunden im Schnitt ein zusätzliches valides Erstgespräch
            pro Woche oben auf die Pipeline.
          </p>
        </div>
        <div className="case-study-metric">
          <span className="metric-value">+2</span>
          <span className="metric-label">valide Erstgespräche pro Woche</span>
        </div>
      </GlassPanel>
      <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
        <a href="/case-study" className="case-study-link">Zur anonymisierten Case Study →</a>
      </div>
    </section>
  )
}

