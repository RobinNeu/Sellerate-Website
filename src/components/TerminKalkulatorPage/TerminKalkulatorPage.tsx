import { useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { useTerminKalkulator } from '../../hooks/useTerminKalkulator'
import './TerminKalkulatorPage.css'

export const TerminKalkulatorPage = () => {
  const {
    clv, setClv,
    margin, setMargin,
    meetingToOffer, setMeetingToOffer,
    offerToCustomer, setOfferToCustomer,
    plusTenMeetings, setPlusTenMeetings,
    plusTenWinRate, setPlusTenWinRate,
    plusTenMargin, setPlusTenMargin,
    results,
    formatCurrency
  } = useTerminKalkulator()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="tk-page">
      <section className="tk-hero">
        <div className="tk-hero-inner">
          <span className="tk-eyebrow">Tools</span>
          <h1 className="tk-hero-title">
            Lead- & <span className="text-gradient">Termin-Kalkulator</span>
          </h1>
          <p className="tk-hero-subtitle">
            Was darf ein qualifizierter Termin kosten, ohne dass du Geld verlierst? 
            Finde heraus, wie viel Potenzial in deinem Sales-Prozess steckt.
          </p>
        </div>
      </section>

      <section className="tk-calculator-section">
        <div className="tk-container">
          <div className="tk-grid">
            
            {/* ── Left: Inputs ───────────────────────────── */}
            <div className="tk-inputs">
              <div className="tk-input-group">
                <h3 className="tk-group-title">Produkt KPI</h3>
                <div className="tk-control">
                  <div className="tk-label-row">
                    <label>Customer Lifetime Value</label>
                    <span className="tk-current-val">{formatCurrency(clv)}</span>
                  </div>
                  <input 
                    type="range" min="5000" max="250000" step="5000" value={clv}
                    onChange={(e) => setClv(Number(e.target.value))}
                  />
                </div>
                <div className="tk-control">
                  <div className="tk-label-row">
                    <label>Marge</label>
                    <span className="tk-current-val">{margin}%</span>
                  </div>
                  <input 
                    type="range" min="5" max="100" step="5" value={margin}
                    onChange={(e) => setMargin(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="tk-input-group">
                <h3 className="tk-group-title">Sales KPI</h3>
                <div className="tk-control">
                  <div className="tk-label-row">
                    <label>Termin zu Angebot (CR)</label>
                    <span className="tk-current-val">{meetingToOffer}%</span>
                  </div>
                  <input 
                    type="range" min="5" max="100" step="5" value={meetingToOffer}
                    onChange={(e) => setMeetingToOffer(Number(e.target.value))}
                  />
                </div>
                <div className="tk-control">
                  <div className="tk-label-row">
                    <label>Angebot zu Kunde (Win-Rate)</label>
                    <span className="tk-current-val">{offerToCustomer}%</span>
                  </div>
                  <input 
                    type="range" min="5" max="100" step="5" value={offerToCustomer}
                    onChange={(e) => setOfferToCustomer(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* ── Right: Results ──────────────────────────── */}
            <div className="tk-results-wrap">
              <GlassPanel className="tk-result-card">
                <div className="tk-result-header">
                  <p>Wie viel darf ein Termin kosten, ohne dass du Geld verlierst?</p>
                  <div className="tk-main-result">{formatCurrency(results.maxCost)}</div>
                </div>

                <div className="tk-result-explanation">
                  <p>
                    Weil dir ein Abschluss <strong>{formatCurrency(results.profitPerDeal)}</strong> Gewinn bringt 
                    — selbst wenn du <strong>{results.meetingsNeeded}</strong> Termine dafür brauchst.
                  </p>
                </div>

                <div className="tk-what-if">
                  <p className="tk-what-if-label">Was wäre, wenn ...</p>
                  <div className="tk-toggles">
                    <button 
                      className={`tk-toggle ${plusTenMeetings ? 'active' : ''}`}
                      onClick={() => setPlusTenMeetings(!plusTenMeetings)}
                    >
                      10% mehr Termine
                    </button>
                    <button 
                      className={`tk-toggle ${plusTenWinRate ? 'active' : ''}`}
                      onClick={() => setPlusTenWinRate(!plusTenWinRate)}
                    >
                      10% bessere Win-Rate
                    </button>
                    <button 
                      className={`tk-toggle ${plusTenMargin ? 'active' : ''}`}
                      onClick={() => setPlusTenMargin(!plusTenMargin)}
                    >
                      10% mehr Marge
                    </button>
                  </div>
                </div>
              </GlassPanel>

              <div className="tk-bottom-cta">
                <p>Du möchtest mehr darüber erfahren? Dann buche dir jetzt einen kostenlosen Beratungstermin!</p>
                <a href="/beratung" className="tk-cta-link">
                  Erstgespräch vereinbaren →
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
