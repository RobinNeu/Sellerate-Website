import { Button } from '../Button/Button'
import { GlassPanel } from '../GlassPanel/GlassPanel'
import './TeamSection.css'

interface TeamMember {
  name: string
  position: string
  description: string
  linkedinUrl?: string
  image?: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Kami Sango',
    position: 'SDR',
    description: 'Spezialist für qualifizierte Erstgespräche und Lead-Generierung.',
    linkedinUrl: '#',
    image: '/kami.jpg'
  },
  {
    name: 'Kevin Hildebrandt',
    position: 'SDR',
    description: 'Experte für B2B-Akquise und Kundenqualifizierung.',
    linkedinUrl: '#',
    image: '/kevin.jpg'
  },
  {
    name: 'Robert Girardi',
    position: 'SDR',
    description: 'Fokus auf strategische Kundenansprache und Terminbuchung.',
    linkedinUrl: '#',
    image: '/robert.jpg'
  },
  {
    name: 'Robin Neu-Breitmayer',
    position: 'Marketing',
    description: 'Verantwortlich für Brand Awareness und Marketing-Strategien.',
    linkedinUrl: '#',
    image: '/robin.jpg'
  },
  {
    name: 'Christian Kaizik',
    position: 'Geschäftsführung',
    description: 'Visionär für agile Sales Validation und Vertriebsinnovation.',
    linkedinUrl: '#',
    image: '/christian.jpg'
  },
  {
    name: 'Richard Karpe',
    position: 'SDR',
    description: 'Profi für Signal-basierte Akquise und Peer-to-Peer Outreach.',
    linkedinUrl: '#',
    image: '/richard.jpg'
  },
  {
    name: 'Tariq Baig',
    position: 'IT-Guy',
    description: 'Technischer Experte für Systeme und Automatisierung.',
    linkedinUrl: '#',
    image: '/tariq.jpg'
  },
  {
    name: 'Kathrin Kaizik',
    position: 'Projektmanagerin',
    description: 'Koordinierung von Projekten und Kundenbetreuung.',
    linkedinUrl: '#',
    image: '/katrin.jpg'
  },
  {
    name: 'Natalia Hoffmann',
    position: 'Sales Consultant',
    description: 'Beratung für optimale Vertriebsprozesse und Strategien.',
    linkedinUrl: '#'
  }
]

export const TeamSection = () => {
  const scrollingMembers = [...teamMembers, ...teamMembers, ...teamMembers]

  return (
    <section id="team" className="team-section">
      <div className="section-header">
        <h2 className="section-title">Das Team</h2>
      </div>

      <div className="team-slider-wrapper">
        <div className="team-slider-track">
          {scrollingMembers.map((member, index) => (
            <GlassPanel key={`${member.name}-${index}`} className="team-member-card">
              <div className="team-member-content">
                <div className="team-member-avatar">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="team-member-photo" />
                  ) : (
                    <div className="team-member-initials">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                </div>
                <h3 className="team-member-name">{member.name}</h3>
                <p className="team-member-position">{member.position}</p>
                <p className="team-member-description">{member.description}</p>
                <div className="team-member-actions">
                  <Button
                    variant="primary"
                    onClick={() => window.location.href = '#contact'}
                  >
                    Termin buchen
                  </Button>
                  {member.linkedinUrl && (
                    <Button
                      variant="secondary"
                      onClick={() => window.open(member.linkedinUrl, '_blank')}
                    >
                      LinkedIn
                    </Button>
                  )}
                </div>
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}

