import { Link } from 'react-router-dom'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import { teamMembers } from '../../lib/teamData'
import './TeamPage.css'
import { useEffect } from 'react'

export const TeamPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="team-page-container">
            <section className="team-hero">
                <h1 className="team-hero-title">Die Menschen hinter Sellerate</h1>
                <p className="team-hero-subtitle">Ein Team aus Spezialisten, Visionären und Machern.</p>
            </section>

            <div className="team-grid">
                {teamMembers.map((member) => (
                    <Link key={member.id} to={`/team/${member.id}`} className="team-card-link">
                        <GlassPanel className="team-grid-card">
                            <div className="team-grid-avatar">
                                {member.image ? (
                                    <img src={member.image} alt={member.name} className="team-grid-photo" />
                                ) : (
                                    <div className="team-grid-initials">
                                        {member.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                )}
                            </div>
                            <div className="team-grid-content">
                                <h3 className="team-grid-name">{member.name}</h3>
                                <p className="team-grid-position">{member.position}</p>
                                <p className="team-grid-short">{member.shortDescription}</p>
                                <div className="team-grid-footer">
                                    <span className="view-profile">Profil ansehen</span>
                                    <svg className="view-profile-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </div>
                            </div>
                        </GlassPanel>
                    </Link>
                ))}
            </div>
        </div>
    )
}
