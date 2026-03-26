import { useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { Button } from '../Button/Button'
import { IconCheck } from '@tabler/icons-react'
import { ScrollReveal } from '../ScrollReveal/ScrollReveal'

// Native Startseite Stylesheets
import '../HeroSection/HeroSection.css'
import '../EvidenceSection/EvidenceSection.css'
import '../SignalSection/SignalSection.css'
import '../ShredderSection/ShredderSection.css'
import '../ChecklistSection/ChecklistSection.css'

// Minimal custom stylesheet for specific grid overrides
import './AuftragsdurchsatzPage.css'

export const AuftragsdurchsatzPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div style={{ paddingTop: '80px', paddingBottom: '120px' }}>
      
      {/* ── 01 HERO (Exact HeroSection Layout) ── */}
      <section className="hero-section">
        <div className="hero-layout">
          <div className="hero-copy">
            {/* Kicker reusing signal eyebrow style */}
            <span className="signal-section-eyebrow">Auftragsdurchsatz — 90 Tage</span>
            <h1 className="hero-headline">
              Anfragen kommen rein.<br/>
              <span className="text-gradient">Aufträge kommen nicht raus.</span>
            </h1>
            <p className="hero-subheadline">
              Vertriebskinetik findet und behebt den Engpass – in 90 Tagen.
            </p>
            <div className="hero-cta">
              <a href="https://sellerate.de/beratung" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <Button magnetic>
                  Gespräch anfragen
                </Button>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img 
              src="/selleratebranding (1).jpg" 
              alt="Vertrieb" 
              className="hero-image"
            />
            <div className="hero-image-overlay">
              <div className="hero-metric">
                <span className="hero-metric-value">-80%</span>
                <span className="hero-metric-label">Reaktionszeit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 BEWEIS (Exact EvidenceSection Layout) ── */}
      <section className="evidence-section">
        <GlassPanel className="case-study-container" style={{ overflow: 'hidden', position: 'relative' }}>
          {/* Custom Background Image injected into the native container */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
             <img src="/selleratebranding (2).jpg" alt="Case Study BG" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
             <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(13,7,22,0.95) 30%, transparent)' }}></div>
          </div>
          <div className="case-study-bg"></div>
          
          <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '4rem', padding: '2rem 1rem' }} className="ad-evidence-split">
            <div className="case-study-content">
              <div className="case-study-badge">Aus der Praxis</div>
              <h3 className="case-study-title" style={{ fontSize: '2.5rem' }}>Maschinenbauer<br/>Deutschland</h3>
              <p className="case-study-text">
                Wir analysierten den gesamten Prozess von Anfrage bis Abschluss.
                Durch gezielte Automatisierung und klare Übergaberegeln zwischen Marketing und Vertrieb 
                konnten wir die Angebotsdurchlaufzeit beim gleichen Kunden von 5 Tagen auf 1 Tag senken.
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}>
              <div className="case-study-metric" style={{ alignItems: 'flex-start', margin: 0 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Reaktionszeit auf Anfragen</span>
                <span className="metric-value">&lt;4h</span>
                <span className="metric-label">Vorher: 2 Tage</span>
              </div>
              <div className="case-study-metric" style={{ alignItems: 'flex-start', margin: 0 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Marketing-Maßnahmen</span>
                <span className="metric-value" style={{ color: 'var(--neon-accent)' }}>+6</span>
                <span className="metric-label">Low Hanging Fruits aktiviert</span>
              </div>
            </div>
          </div>
        </GlassPanel>
      </section>

      {/* ── 03 PROBLEM (Using SignalSection text styling + custom grid) ── */}
      <section className="signal-section" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 5%' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="signal-section-eyebrow">Warum es passiert</span>
            <h2 className="signal-section-headline" style={{ margin: '0 auto' }}>
                Der Umsatz geht im Prozess <span className="text-gradient">verloren.</span>
            </h2>
        </div>
        
        <div className="ad-grid-2">
          {[
            { n: '01', t: 'Anfragen bleiben zu lange liegen. Wer zuerst antwortet, gewinnt – nicht wer am besten ist.', img: '/selleratebranding (3).jpg' },
            { n: '02', t: 'Angebote dauern Tage. Bis sie rausgehen, hat der Wettbewerber schon abgeschlossen.', img: '/selleratebranding (4).jpg' },
            { n: '03', t: 'Follow-ups passieren nicht systematisch. Leads erkälten, Abschlussquoten sinken.', img: '/selleratebranding (5).jpg' },
            { n: '04', t: 'Marketing und Vertrieb übergeben Leads aneinander vorbei. Potenzial bleibt ungenutzt.', img: '/selleratebranding (6).jpg' }
          ].map(p => (
            <GlassPanel key={p.n} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '200px', width: '100%' }}>
                <img src={p.img} alt={`Problem ${p.n}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '2rem' }}>
                 <span className="signal-section-eyebrow" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.2rem' }}>{p.n}</span>
                 <p className="signal-section-body" style={{ margin: 0 }}>{p.t}</p>
              </div>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* ── 04 WAS WIR NICHT SIND (Exact ShredderSection ScrollReveal Layout) ── */}
      <section className="shredder-section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="shredder-full">
          <ScrollReveal
            baseOpacity={0}
            enableBlur={true}
            baseRotation={2}
            blurStrength={10}
            containerClassName="shredder-reveal-title"
          >
            Kein Workshop. Kein Deck. Keine Theorie.
          </ScrollReveal>

          <ScrollReveal
            baseOpacity={0.08}
            enableBlur={true}
            baseRotation={1}
            blurStrength={8}
            containerClassName="shredder-reveal-body"
            textClassName="shredder-reveal-body-text"
          >
            Wir sitzen nicht im Besprechungsraum und zeigen Ihnen, was Sie falsch machen. Wir gehen rein, arbeiten 90 Tage direkt mit Ihrem Team – und bauen gemeinsam das, was fehlt.
          </ScrollReveal>
        </div>
      </section>

      {/* ── 05 PHASEN (Ablauf) ── */}
      <section className="signal-section" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 5%', marginBottom: '12rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="signal-section-eyebrow">Der Ablauf</span>
            <h2 className="signal-section-headline" style={{ margin: '0 auto' }}>
                In 90 Tagen zum <span className="text-gradient">performanten</span> Vertrieb
            </h2>
        </div>
        
        <div className="ad-grid-3">
           {[
             { num: 'Phase 01', wk: 'Woche 1–2', title: 'Engpass finden.', text: 'Wir analysieren Ihren Vertriebsprozess von Anfrage bis Abschluss. Wo geht konkret Geld verloren? Wir priorisieren nach Impact – nicht nach Aufwand.', res: 'Klarer Maßnahmenplan. Kein Folienstack.', img: '/selleratebranding (7).jpg' },
             { num: 'Phase 02', wk: 'Woche 3–10', title: 'Umsetzen.', text: 'Wir greifen direkt in operative Abläufe ein. Automatisieren, vereinfachen, bauen was fehlt – gemeinsam mit Ihrem Team, im laufenden Betrieb.', res: 'Reaktionszeit runter. Angebotszyklen kürzer.', img: '/selleratebranding (8).jpg' },
             { num: 'Phase 03', wk: 'Woche 11–12', title: 'Verankern.', text: 'Alles wird dokumentiert. Ihr Team wird befähigt. Der Durchlauf läuft nach 90 Tagen ohne uns weiter. Kein Abhängigkeitsverhältnis.', res: 'Kein Rückfall in alte Muster.', img: '/selleratebranding (9).jpg' }
           ].map((phase, i) => (
             <GlassPanel key={i} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
               <div style={{ height: '220px', width: '100%' }}>
                  <img src={phase.img} alt={phase.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
               </div>
               <div style={{ padding: '2.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                   <span className="signal-section-eyebrow" style={{ color: 'rgba(255,255,255,0.4)', margin: 0 }}>{phase.num}</span>
                   <span className="signal-section-eyebrow" style={{ margin: 0 }}>{phase.wk}</span>
                 </div>
                 <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', marginBottom: '1rem', lineHeight: 1.1 }}>{phase.title}</h3>
                 <p className="signal-section-body" style={{ flexGrow: 1, marginBottom: '2rem' }}>{phase.text}</p>
                 <div style={{ padding: '1rem', background: 'rgba(0, 240, 255, 0.05)', borderLeft: '2px solid var(--neon-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--neon-accent)' }}>
                   Ergebnis: {phase.res}
                 </div>
               </div>
             </GlassPanel>
           ))}
        </div>
      </section>

      {/* ── 06 INVESTMENT & CTA (Exact ChecklistSection Layout) ── */}
      <section className="checklist-section" style={{ paddingBottom: '0' }}>
        <div className="final-cta-glow"></div>
        <h2 className="final-cta-headline">Investment & Commitment</h2>
        <p className="final-cta-subheadline">
          Klares Modell. Kein Scope-Creep.
        </p>

        <div className="ad-grid-2" style={{ maxWidth: '1100px', margin: '4rem auto', textAlign: 'left' }}>
           <GlassPanel style={{ padding: '4rem' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '5rem', fontWeight: 700, letterSpacing: '-0.05em', color: 'var(--neon-accent)', lineHeight: 1 }}>30K</div>
              <div className="signal-section-eyebrow" style={{ color: 'rgba(255,255,255,0.5)', marginTop: '1rem' }}>Festpreis · 90 Tage · alles inklusive</div>
              <ul className="signal-section-list" style={{ marginTop: '2rem', gap: '1.25rem' }}>
                 <li><IconCheck size={20} color="var(--neon-accent)" /> Vollständige Analyse Ihrer Vertriebsprozesse</li>
                 <li><IconCheck size={20} color="var(--neon-accent)" /> Operative Umsetzung direkt mit Ihrem Team</li>
                 <li><IconCheck size={20} color="var(--neon-accent)" /> Automatisierungen und Prozessbauten</li>
                 <li><IconCheck size={20} color="var(--neon-accent)" /> Übergabe-Playbook und Dokumentation</li>
                 <li><IconCheck size={20} color="var(--neon-accent)" /> Kein Stundensatz. Kein Scope-Creep.</li>
              </ul>
           </GlassPanel>

           <GlassPanel style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.04em', color: 'var(--neon-accent)', marginBottom: '1.5rem', lineHeight: 1.1 }}>Unser Commitment</h3>
              <p className="signal-section-body">
                Wir definieren zu Beginn gemeinsam messbare Ziele –
                Reaktionszeit, Angebotsdurchlaufzeit, Abschlussquote.
                <br/><br/>
                Erreichen wir diese Ziele bis Woche 10 nicht, <strong style={{color: '#fff'}}>arbeiten wir kostenfrei weiter, bis wir es tun.</strong>
              </p>
           </GlassPanel>
        </div>

        <div style={{ textAlign: 'center', marginTop: '8rem' }}>
          <h2 className="final-cta-headline">Finden Sie heraus, wo Aufträge liegenbleiben.</h2>
          <p className="final-cta-subheadline">
            Kein Pitch. Erste ehrliche Einschätzung, ob der Auftragsdurchsatz bei Ihnen Sinn macht.
          </p>
          <div className="checklist-cta-container visible" style={{ marginTop: '3rem' }}>
             <a href="https://sellerate.de/beratung" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <Button size="large" magnetic>
                30 Min. Erstgespräch anfragen
              </Button>
            </a>
          </div>
        </div>
      </section>
      
    </div>
  )
}
