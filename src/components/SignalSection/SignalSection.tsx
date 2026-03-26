import { GlassPanel } from '../GlassPanel/GlassPanel'
import { SignalRadar } from '../SignalRadar/SignalRadar'
import './SignalSection.css'

export const SignalSection = () => {
    return (
        <section id="system" className="signal-section">
            <div className="signal-section-layout">
                <div className="signal-section-copy">
                    <span className="signal-section-eyebrow">Signalradar:</span>
                    <h2 className="signal-section-headline">
                        Deshalb: Wir rufen im<br />richtigen Moment an.
                    </h2>
                    <p className="signal-section-body">
                        Nicht jeder Anruf ist ein guter Anruf. Wir beobachten kontinuierlich
                        Signale im Markt – neue Rollen, Standorterweiterungen, Strategiewechsel –
                        und kontaktieren Entscheider genau dann, wenn Ihr Thema auf deren Tisch liegt.
                    </p>

                </div>

                <GlassPanel className="signal-section-widget">
                    <SignalRadar />
                </GlassPanel>
            </div>
        </section>
    )
}
