import { useParams, Link } from 'react-router-dom'
import { teamMembers } from '../../lib/teamData'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { Button } from '../Button/Button'
import './TeamMemberPage.css'
import { useEffect } from 'react'

export const TeamMemberPage = () => {
    const { id } = useParams<{ id: string }>()
    const member = teamMembers.find(m => m.id === id)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    if (!member) {
        return (
            <div className="member-not-found">
                <h2>Mitglied nicht gefunden</h2>
                <Link to="/team">Zurück zum Team</Link>
            </div>
        )
    }

    return (
        <div className="member-page">
            <div className="member-page-header">
                <Link to="/team" className="back-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Zurück zur Übersicht
                </Link>
            </div>

            <div className="member-grid">
                <div className="member-visual">
                    <div className="member-image-frame">
                        {member.image ? (
                            <img src={member.image} alt={member.name} className="member-full-photo" />
                        ) : (
                            <div className="member-placeholder-photo">
                                {member.name.split(' ').map(n => n[0]).join('')}
                            </div>
                        )}
                    </div>

                    <div className="member-fast-facts">
                        <div className="fact-item">
                            <span className="fact-label">Position</span>
                            <span className="fact-value">{member.position}</span>
                        </div>
                        <div className="fact-item">
                            <span className="fact-label">Fokus</span>
                            <div className="specialties-list">
                                {member.specialties.map(s => <span key={s} className="specialty-tag">{s}</span>)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="member-content">
                    <h1 className="member-name">{member.name}</h1>
                    <p className="member-bio">{member.fullBio}</p>

                    <div className="member-testimonials">
                        <h2 className="section-subtitle">Was Kollegen über {member.name.split(' ')[0]} sagen</h2>
                        <div className="testimonials-grid">
                            {member.testimonials.map((t, i) => (
                                <GlassPanel key={i} className="testimonial-card">
                                    <p className="testimonial-text">"{t.text}"</p>
                                    <span className="testimonial-author">— {t.author}</span>
                                </GlassPanel>
                            ))}
                        </div>
                    </div>

                    <div className="member-cta">
                        <Button variant="primary" onClick={() => window.location.href = 'https://sellerate.de/beratung/#termin'}>
                            Meeting mit {member.name.split(' ')[0]} buchen
                        </Button>
                        <Button variant="secondary" onClick={() => window.open(member.linkedinUrl, '_blank')}>
                            LinkedIn Profil
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
