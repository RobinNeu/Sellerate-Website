import './CaseStudyPage.css'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'

export const CaseStudyPage = () => {
    return (
        <>
            <Header />
            <main className="case-study-page">
                <div className="case-study-page-inner">
                    <span className="case-study-page-eyebrow">Case Study</span>
                    <h1 className="case-study-page-headline">Demnächst verfügbar</h1>
                    <p className="case-study-page-body">
                        Diese anonymisierte Case Study wird in Kürze veröffentlicht.
                        Melden Sie sich gerne für ein Erstgespräch, um mehr über unsere bisherigen Projektergebnisse zu erfahren.
                    </p>
                    <a href="/beratung" className="case-study-page-cta">Erstgespräch vereinbaren →</a>
                </div>
            </main>
            <Footer />
        </>
    )
}
