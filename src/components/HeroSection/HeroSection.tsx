import { Button } from '../Button/Button'
import './HeroSection.css'

export const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 className="hero-headline">
            Erstgespräche für Ihren <span className="text-gradient">Vertrieb.</span>
          </h1>
          <p className="hero-subheadline">
            Keine nervigen Skripte, keine Spam-Mails, nur echte Gespräche mit Kunden, die Ihr Produkt brauchen könnten.
            Wir identifizieren Entscheidungsträger, qualifizieren sie über Social Selling und liefern Ihnen validierte Abschlusstermine.
          </p>
          <div className="hero-cta">
            <Button magnetic>
              Quatsch mit Christian
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="/hero.jpg"
            alt="Sellerate Team"
            className="hero-image"
          />
          <div className="hero-image-overlay">
            <div className="hero-metric">
              <span className="hero-metric-value">+12</span>
              <span className="hero-metric-label">Valide Erstgespräche / Monat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
