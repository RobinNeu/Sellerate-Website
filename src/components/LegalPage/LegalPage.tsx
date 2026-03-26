import { useParams, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { legalContent } from '../../lib/legalContent'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { GoArrowLeft } from 'react-icons/go'
import './LegalPage.css'

export const LegalPage = () => {
    const { type } = useParams<{ type: string }>()
    const content = legalContent[type || '']

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [type])

    if (!content) {
        return (
            <div className="legal-page-not-found">
                <GlassPanel className="not-found-panel">
                    <h2>Seite nicht gefunden</h2>
                    <p>Die gesuchte rechtliche Information existiert leider nicht.</p>
                    <Link to="/" className="back-link">
                        <GoArrowLeft /> Zur Startseite
                    </Link>
                </GlassPanel>
            </div>
        )
    }

    return (
        <div className="legal-page">
            <div className="legal-page-container">
                <Link to="/" className="back-button-legal">
                    <GoArrowLeft /> Zurück
                </Link>
                <GlassPanel className="legal-content-panel">
                    <div 
                        className="legal-body" 
                        dangerouslySetInnerHTML={{ __html: content }} 
                    />
                </GlassPanel>
            </div>
        </div>
    )
}
