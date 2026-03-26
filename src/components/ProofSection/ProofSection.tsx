import { GlassPanel } from '../GlassPanel/GlassPanel'
import './ProofSection.css'

export const ProofSection = () => {
  return (
    <section className="proof-section">
      <GlassPanel className="proof-card">
        <img
          className="proof-card-image"
          src="/christian2.png"
          alt="Geschäftsführer"
          loading="lazy"
        />
      </GlassPanel>
      <div className="proof-text">
        <h2 className="section-title">"Wir wollen beweisen, dass Akquise auch angenehm sein kann."</h2>
        <p className="section-paragraph large">
          Unser Anspruch: Wenn wir jemanden kontaktieren, soll sich das Gespräch für die Person lohnen.
          Egal ob sie kauft oder nicht. Das ist der Sellerate Standard.
        </p>
        <div className="principles-divider">
          <svg className="principles-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5l9 9-9 9-9-9 9-9z" />
          </svg>
          <span className="principles-text">Christian Kaizik, Geschäftsführer Sellerate</span>
        </div>
      </div>
    </section>
  )
}

