import './ShredderSection.css'
import { ScrollReveal } from '../ScrollReveal/ScrollReveal'

export const ShredderSection = () => {
  return (
    <section id="mission" className="shredder-section">
      <div className="shredder-full">
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
          containerClassName="shredder-reveal-title"
        >
          Wir mögen Agenturen auch nicht.
        </ScrollReveal>

        <ScrollReveal
          baseOpacity={0.08}
          enableBlur={true}
          baseRotation={3}
          blurStrength={8}
          containerClassName="shredder-reveal-body"
          textClassName="shredder-reveal-body-text"
        >
          Viele Agenturen hinterlassen Chaos. Nervige Skripte und aggressives Verhalten schaden Ihrer Marke. Wir glauben daran, dass Vertrieb sich gut anfühlen darf – für beide Seiten.
        </ScrollReveal>
      </div>
    </section>
  )
}
