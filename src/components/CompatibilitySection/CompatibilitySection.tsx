import { useState, useEffect } from 'react'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './CompatibilitySection.css'

const SELLERATE_VALUES = {
    speed: 80,
    delegation: 50,
    ambiguity: 90,
    conflict: 60
}

const TOLERANCE = 15

interface SliderConfig {
    id: keyof typeof SELLERATE_VALUES
    label: string
    leftLabel: string
    rightLabel: string
}

const sliders: SliderConfig[] = [
    { id: 'speed', label: 'Perfektionismus vs. Schnelligkeit', leftLabel: 'Perfektionismus', rightLabel: 'Schnelligkeit' },
    { id: 'delegation', label: 'Grad der Selbstbeteiligung', leftLabel: 'Mitarbeiten', rightLabel: 'Abgeben' },
    { id: 'ambiguity', label: 'Toleranz für Unklarheit', leftLabel: 'Klare Specs', rightLabel: 'Gut mit Ambiguität' },
    { id: 'conflict', label: 'Konfliktstil', leftLabel: 'Direkt/Offen', rightLabel: 'Moderiert' }
]

export const CompatibilitySection = () => {
    const [values, setValues] = useState({ speed: 50, delegation: 50, ambiguity: 50, conflict: 50 })
    const [matchScore, setMatchScore] = useState(0)
    const [showSuccess, setShowSuccess] = useState(false)

    useEffect(() => {
        const keys = Object.keys(SELLERATE_VALUES) as (keyof typeof SELLERATE_VALUES)[]
        let totalDiff = 0
        keys.forEach(key => { totalDiff += Math.abs(values[key] - SELLERATE_VALUES[key]) })
        const score = Math.round(100 - (totalDiff / (100 * keys.length)) * 100)
        setMatchScore(score)
        setShowSuccess(keys.every(key => Math.abs(values[key] - SELLERATE_VALUES[key]) <= TOLERANCE))
    }, [values])

    const handleSliderChange = (id: keyof typeof SELLERATE_VALUES, value: number) => {
        setValues(prev => ({ ...prev, [id]: value }))
    }

    return (
        <section className="compat-section">
            <div className="compat-section-layout">
                {/* Left: copy + match score */}
                <div className="compat-section-copy">
                    <span className="compat-section-eyebrow">Kultur-Kompass</span>
                    <h2 className="compat-section-headline">Passen wir zusammen?</h2>
                    <p className="compat-section-body">
                        Gute Zusammenarbeit beginnt mit ehrlicher Selbsteinschätzung.
                        Stellen Sie die Regler ein und finden Sie heraus, ob unsere
                        Arbeitsweise zu Ihnen passt.
                    </p>

                    <div className={`compat-score-block ${showSuccess ? 'is-success' : ''}`}>
                        <div className="compat-score-number">{matchScore}<span>%</span></div>
                        <div className="compat-score-label">Match mit Sellerate</div>
                    </div>

                    {showSuccess && (
                        <div className="compat-success-msg">
                            <span>🎯</span>
                            <span><strong>Perfekt!</strong> Unsere Arbeitsweisen passen zusammen. Zeit für ein Gespräch?</span>
                        </div>
                    )}
                </div>

                {/* Right: sliders */}
                <GlassPanel className={`compat-section-card ${showSuccess ? 'is-matched' : ''}`}>
                    <div className="compatibility-sliders">
                        {sliders.map(slider => (
                            <div key={slider.id} className="compat-slider">
                                <div className="compat-slider-header">
                                    <span className="compat-slider-label">{slider.label}</span>
                                </div>
                                <div className="compat-slider-track-wrapper">
                                    <span className="compat-slider-end-label">{slider.leftLabel}</span>
                                    <div className="compat-slider-track">
                                        <input
                                            type="range" min="0" max="100"
                                            value={values[slider.id]}
                                            onChange={e => handleSliderChange(slider.id, parseInt(e.target.value))}
                                            className="compat-slider-input"
                                        />
                                        <div className="compat-slider-fill" style={{ width: `${values[slider.id]}%` }} />
                                        <div className="compat-slider-thumb" style={{ left: `${values[slider.id]}%` }} />
                                        <div className="compat-slider-target" style={{ left: `${SELLERATE_VALUES[slider.id]}%` }} title="Sellerate" />
                                    </div>
                                    <span className="compat-slider-end-label">{slider.rightLabel}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassPanel>
            </div>
        </section>
    )
}
