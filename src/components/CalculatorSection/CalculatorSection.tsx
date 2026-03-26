import { GlassPanel } from '../GlassPanel/GlassPanel'
import { PipelineCalculator } from '../PipelineCalculator/PipelineCalculator'
import './CalculatorSection.css'

export const CalculatorSection = () => {
    return (
        <section className="calculator-section">
            <div className="calculator-section-inner">
                <span className="calculator-section-eyebrow">Pipeline Velocity</span>
                <h2 className="calculator-section-headline">
                    Was kostet ein fehlender Termin?
                </h2>
                <p className="calculator-section-body">
                    Stellen Sie Ihre durchschnittliche Dealgröße und die Anzahl
                    der qualifizierten Erstgespräche ein – und sehen Sie sofort,
                    welchen Pipeline-Effekt wir für Sie erzeugen können.
                </p>

                <GlassPanel className="calculator-section-card">
                    <PipelineCalculator />
                </GlassPanel>

                <p className="calculator-section-hint">
                    Basiert auf Ihrem durchschnittlichen Deal-Wert × valide Gespräche pro Monat.
                    Conversion nicht eingerechnet.
                </p>
            </div>
        </section>
    )
}
