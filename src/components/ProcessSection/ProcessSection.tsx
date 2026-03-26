import { GlassPanel } from '../GlassPanel/GlassPanel'
import {
  IconDatabase,
  IconMessageCircle2,
  IconCalendarCheck,
  IconRocket,
  IconChartBar
} from '@tabler/icons-react'
import { useMemo, useState } from 'react'
import './ProcessSection.css'

export const ProcessSection = () => {
  type NodeId = 'daten' | 'ansprache' | 'termin' | 'marketing' | 'auswertung'

  const nodes = useMemo(
    () => [
      {
        id: 'daten' as const,
        label: 'Daten & Signale',
        description:
          'Wir starten mit den Daten, um die Entscheider zu finden, die jetzt gerade kaufen wollen.',
        more:
          'Wir identifizieren relevante Buying-Signale, priorisieren nach Timing und bauen eine saubere Entscheidermatrix. Ergebnis: eine fokussierte Kontaktliste mit klarer Begründung, warum jetzt.',
        kpis: ['Reply-Rate', 'Signal-Trefferquote', 'ICP-Fit Score'],
        icon: <IconDatabase />
      },
      {
        id: 'ansprache' as const,
        label: 'Ansprache',
        description: 'Personalisierte Kontaktaufnahme für echte Aufmerksamkeit.',
        more:
          'Wir formulieren kurze, respektvolle Messages mit Kontext aus dem Signal – ohne Pitch-Floskeln. Mehrkanalig, mit klaren Hypothesen, welche Winkel funktionieren.',
        kpis: ['Antwortquote', 'Positivquote', 'Time-to-First-Reply'],
        icon: <IconMessageCircle2 />
      },
      {
        id: 'termin' as const,
        label: 'Termin',
        description: 'Qualifizierte Termine direkt in Ihrem Kalender gebucht.',
        more:
          'Wir qualifizieren vor, klären Rahmenbedingungen und buchen nur Gespräche mit echtem Bedarf. Ergebnis: weniger Showcalls, mehr Substanz – direkt im Kalender.',
        kpis: ['Show-Rate', 'SQL-Rate', 'Cost-per-Meeting'],
        icon: <IconCalendarCheck />
      },
      {
        id: 'marketing' as const,
        label: 'Marketing',
        description: 'Begleitende Inhalte, die Vertrauen aufbauen und Signale liefern.',
        more:
          'Content unterstützt die Ansprache: Proof, Cases, kurze Assets. Gleichzeitig sammeln wir Engagement-Signale (Klicks, Verweildauer, Returns), die wir wieder ins Targeting zurückspielen.',
        kpis: ['Engagement', 'Return-Visits', 'Content→Reply Lift'],
        icon: <IconRocket />
      },
      {
        id: 'auswertung' as const,
        label: 'Auswertung',
        description: 'Jeder Schritt wird getrackt und analysiert.',
        more:
          'Wir tracken jeden Touchpoint, identifizieren Engpässe und testen gezielt neue Varianten. So entsteht ein kontinuierlicher Verbesserungszyklus statt Bauchgefühl.',
        kpis: ['Pipeline Velocity', 'Win-Rate', 'Learning-Rate/Woche'],
        icon: <IconChartBar />
      }
    ],
    []
  )

  const [activeId, setActiveId] = useState<NodeId>('auswertung')
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[4]

  const setActive = (id: NodeId) => setActiveId(id)

  return (
    <section id="process" className="process-section">
      <div className="process-header">
        <h2 className="section-title">Sellerate bringt Ihren Vertrieb Stück für Stück nach vorne.</h2>
        <p className="section-paragraph">
          Unser Prozess verbindet alle Teile Ihres Vertriebs in einem kontinuierlichen Verbesserungszyklus
        </p>
      </div>

      <div className="process-cycle-shell">
        <div className="process-cycle-and-detail">
          <div className="process-cycle" aria-label="Sellerates Vertriebsprozess Zyklus">
            <svg className="process-cycle-svg" viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <linearGradient id="processRing" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(0, 240, 255, 0.40)" />
                  <stop offset="50%" stopColor="rgba(124, 92, 255, 0.35)" />
                  <stop offset="100%" stopColor="rgba(255, 78, 163, 0.30)" />
                </linearGradient>
                <filter id="processGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="0.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Clockwise ring with proper arrowhead */}
              <path
                className="process-ring-path"
                d="M50 12 A38 38 0 1 1 49.9 12"
                filter="url(#processGlow)"
              />

              {/* Radials: highlight active */}
              <line className={`process-radial ${activeId === 'daten' ? 'is-active' : ''}`} x1="50" y1="50" x2="28" y2="24" />
              <line className={`process-radial ${activeId === 'ansprache' ? 'is-active' : ''}`} x1="50" y1="50" x2="72" y2="24" />
              <line className={`process-radial ${activeId === 'termin' ? 'is-active' : ''}`} x1="50" y1="50" x2="78" y2="76" />
              <line className={`process-radial ${activeId === 'marketing' ? 'is-active' : ''}`} x1="50" y1="50" x2="22" y2="76" />
            </svg>

            <button
              type="button"
              className={`process-node-btn process-node-center ${activeId === 'auswertung' ? 'is-active' : ''}`}
              onMouseEnter={() => setActive('auswertung')}
              onFocus={() => setActive('auswertung')}
              onClick={() => setActive('auswertung')}
              aria-pressed={activeId === 'auswertung'}
            >
              <GlassPanel className="process-node-panel no-hover">
                <span className="process-node-icon" aria-hidden="true">
                  {nodes.find((n) => n.id === 'auswertung')?.icon}
                </span>
                <span className="process-node-title">Auswertung</span>
                <span className="process-node-sub">Kontinuierliche Optimierung</span>
              </GlassPanel>
            </button>

            <button
              type="button"
              className={`process-node-btn process-node tl ${activeId === 'daten' ? 'is-active' : ''}`}
              onMouseEnter={() => setActive('daten')}
              onFocus={() => setActive('daten')}
              onClick={() => setActive('daten')}
              aria-pressed={activeId === 'daten'}
            >
              <GlassPanel className="process-node-panel no-hover">
                <span className="process-node-icon" aria-hidden="true">
                  {nodes.find((n) => n.id === 'daten')?.icon}
                </span>
                <span className="process-node-title">Daten & Signale</span>
              </GlassPanel>
            </button>

            <button
              type="button"
              className={`process-node-btn process-node tr ${activeId === 'ansprache' ? 'is-active' : ''}`}
              onMouseEnter={() => setActive('ansprache')}
              onFocus={() => setActive('ansprache')}
              onClick={() => setActive('ansprache')}
              aria-pressed={activeId === 'ansprache'}
            >
              <GlassPanel className="process-node-panel no-hover">
                <span className="process-node-icon" aria-hidden="true">
                  {nodes.find((n) => n.id === 'ansprache')?.icon}
                </span>
                <span className="process-node-title">Ansprache</span>
              </GlassPanel>
            </button>

            <button
              type="button"
              className={`process-node-btn process-node br ${activeId === 'termin' ? 'is-active' : ''}`}
              onMouseEnter={() => setActive('termin')}
              onFocus={() => setActive('termin')}
              onClick={() => setActive('termin')}
              aria-pressed={activeId === 'termin'}
            >
              <GlassPanel className="process-node-panel no-hover">
                <span className="process-node-icon" aria-hidden="true">
                  {nodes.find((n) => n.id === 'termin')?.icon}
                </span>
                <span className="process-node-title">Termin</span>
              </GlassPanel>
            </button>

            <button
              type="button"
              className={`process-node-btn process-node bl ${activeId === 'marketing' ? 'is-active' : ''}`}
              onMouseEnter={() => setActive('marketing')}
              onFocus={() => setActive('marketing')}
              onClick={() => setActive('marketing')}
              aria-pressed={activeId === 'marketing'}
            >
              <GlassPanel className="process-node-panel no-hover">
                <span className="process-node-icon" aria-hidden="true">
                  {nodes.find((n) => n.id === 'marketing')?.icon}
                </span>
                <span className="process-node-title">Marketing</span>
              </GlassPanel>
            </button>
          </div>

          <GlassPanel className="process-detail-card no-hover" style={{ pointerEvents: 'auto' }}>
            <div className="process-detail-header">
              <div className="process-detail-icon" aria-hidden="true">
                {activeNode.icon}
              </div>
              <div>
                <div className="process-detail-title">{activeNode.label}</div>
              </div>
            </div>
            <p className="process-detail-text">{activeNode.description}</p>

            <div className="process-detail-kpis" aria-label="Beispiel-KPIs">
              {activeNode.kpis.map((kpi) => (
                <span key={kpi} className="process-kpi-pill">
                  {kpi}
                </span>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Mobile/Small: list fallback */}
        <div className="process-cycle-list" aria-label="Sellerates Vertriebsprozess Liste">
          {nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`process-list-item ${activeId === n.id ? 'is-active' : ''}`}
              onClick={() => setActive(n.id)}
              aria-pressed={activeId === n.id}
            >
              <span className="process-list-icon" aria-hidden="true">
                {n.icon}
              </span>
              <span className="process-list-body">
                <span className="process-list-title">{n.label}</span>
                <span className="process-list-desc">{n.description}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
