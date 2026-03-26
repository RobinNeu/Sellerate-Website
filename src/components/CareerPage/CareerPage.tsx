import { useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './CareerPage.css'

const methodology = [
  {
    icon: '🎯',
    title: 'Authentischer Vertrieb',
    text: 'Bei uns gibt es keine kalten Listen oder stumpfes Abarbeiten von Schlagzahlen. Wir setzen auf echten Dialog und Mehrwert.'
  },
  {
    icon: '🌱',
    title: 'Wachstum im Fokus',
    text: 'Unsere Vision ist es, Menschen im Vertrieb nachhaltig weiterzubringen. Deine Entwicklung ist unser Erfolg.'
  },
  {
    icon: '🔄',
    title: 'Offenheit für Quereinsteiger',
    text: 'Neue Perspektiven sind bei uns Gold wert. Wir begleiten dich intensiv beim Einstieg in die Sales-Welt.'
  }
]

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Sales Account Manager',
    text: 'Ich kam aus dem Bereich Marketing und hatte Lust auf echten Kundenkontakt. Bei Sellerate wurde ich nicht ins kalte Wasser geworfen, sondern Schritt für Schritt aufgebaut. Das Team-Gefühl ist hier wirklich anders.'
  },
  {
    name: 'Lukas K.',
    role: 'Junior Account Manager',
    text: 'Keine sinnlosen Call-Quoten, sondern der Fokus auf Qualität. Die Arbeitspräferenzanalyse hat mir geholfen, genau die Aufgaben zu finden, die mir Spaß machen und in denen ich am besten bin.'
  },
  {
    name: 'Julia W.',
    role: 'Senior Consultant',
    text: 'Was mich begeistert, ist die Vision: Wir digitalisieren Vertrieb nicht nur technisch, sondern menschlich. Quereinsteiger bringen hier oft die spannendsten Impulse rein.'
  }
]

export const CareerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="career-page">
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="career-hero">
        <div className="career-hero-inner">
          <span className="career-eyebrow">Jobs & Kultur</span>
          <h1 className="career-hero-title">
            Karriere bei <span className="text-gradient">Sellerate</span>
          </h1>
          <p className="career-hero-subtitle">
            Wir suchen Menschen, die Vertrieb neu denken wollen. Authentisch, menschlich und ohne Hamsterrad. Entdecke, ob du zu uns passt.
          </p>
          <a href="#jobs" className="career-cta-btn">
            Offene Stellen ansehen
          </a>
        </div>
      </section>

      {/* ── DNA/Methodology ───────────────────────────── */}
      <section className="career-dna">
        <div className="section-container">
          <div className="dna-grid">
            {methodology.map((m, i) => (
              <GlassPanel key={i} className="dna-card">
                <div className="dna-icon">{m.icon}</div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </section>

      {/* ── Framework (Arbeitspräferenzanalyse) ────────── */}
      <section className="career-framework">
        <div className="section-container">
          <GlassPanel className="framework-panel">
            <div className="framework-content">
              <span className="framework-tag">Unsere Methode</span>
              <h2>Wer bist du wirklich?</h2>
              <p>
                Wir arbeiten mit einem Framework namens <strong>Arbeitspräferenzanalyse</strong>. 
                Damit finden wir gemeinsam heraus, welche Art von Arbeit am besten zu deinem Wesen passt 
                und in welcher Team-Konstellation du am besten harmonierst. 
              </p>
              <p>
                Es geht uns nicht darum, dich in eine Box zu stecken — sondern darum, dir den Platz zu geben, 
                an dem du deine PS wirklich auf die Straße bringst.
              </p>
            </div>
            <div className="framework-visual">
              <div className="framework-circles">
                <div className="circle c1">Stärken</div>
                <div className="circle c2">Werte</div>
                <div className="circle c3">Impact</div>
              </div>
            </div>
          </GlassPanel>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────── */}
      <section className="career-testimonials">
        <div className="section-container">
          <h2 className="section-title">Das sagt unser Team</h2>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <GlassPanel key={i} className="testimonial-card">
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-meta">
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </GlassPanel>
            ))}
          </div>
        </div>
      </section>

      {/* ── Jobs ──────────────────────────────────────── */}
      <section id="jobs" className="career-jobs">
        <div className="section-container">
          <h2 className="section-title">Deine Chance</h2>
          <div className="jobs-list">
            <GlassPanel className="job-card">
              <div className="job-info">
                <h3>Junior Sales Account Manager (m/w/d)</h3>
                <p>Remote / Home-Office | Vollzeit</p>
                <div className="job-tags">
                  <span className="job-tag">Modernes CRM</span>
                  <span className="job-tag">Social Selling</span>
                  <span className="job-tag">Mentoring</span>
                </div>
              </div>
              <a 
                href="https://sellerate.de/junior-sales-account-manager-m-w-d/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="job-apply-btn"
              >
                Details & Bewerbung
              </a>
            </GlassPanel>
          </div>
          <p className="spontas-note">
            Nichts Passendes dabei? Wir freuen uns immer über Initiativbewerbungen an <strong>info@sellerate.de</strong>.
          </p>
        </div>
      </section>
    </div>
  )
}
