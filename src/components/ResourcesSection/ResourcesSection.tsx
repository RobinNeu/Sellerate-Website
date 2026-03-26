import { GlassPanel } from '../GlassPanel/GlassPanel'
import './ResourcesSection.css'

interface Resource {
  badge: string
  title: string
  text: string
  authorName: string
  authorImage: string
}

const resources: Resource[] = [
  {
    badge: 'Artikel',
    title: 'Was ein valides Erstgespräch wirklich ausmacht',
    text: 'Ein kurzer Leitfaden, wie Sie Ihre Pipeline von "interessantem Smalltalk" auf messbare, vertriebsrelevante Gespräche umstellen.',
    authorName: 'Kami Sango',
    authorImage: '/kami.jpg'
  },
  {
    badge: 'Guide',
    title: 'Signal-basierter Vertrieb für B2B',
    text: 'Wie Sie Jobwechsel, Standorterweiterungen und strategische Initiativen nutzen, um im richtigen Moment anzurufen.',
    authorName: 'Robin Neu-Breitmayer',
    authorImage: '/robin.jpg'
  },
  {
    badge: 'Playbook',
    title: 'Peer-to-Peer statt Skript-Schule',
    text: 'Wie Ihre Fachleute ohne Verkaufsbühne überzeugender sind als jedes Callcenter.',
    authorName: 'Robert Girardi',
    authorImage: '/robert.jpg'
  }
]

export const ResourcesSection = () => {
  return (
    <section className="resources-section" id="resources">
      <div className="section-header">
        <h2 className="section-title">Blog und Ressourcen</h2>
        <span className="section-header-hint">Demnächst verfügbar</span>
      </div>
      <div className="resources-grid">
        {resources.map((resource, index) => (
          <GlassPanel key={index} className="resource-card">
            <span className="resource-badge">{resource.badge}</span>
            <h3 className="resource-title">{resource.title}</h3>
            <p className="resource-text">{resource.text}</p>
            <div className="resource-footer">
              <div className="resource-author">
                <img
                  className="resource-author-avatar"
                  src={resource.authorImage}
                  alt={resource.authorName}
                  loading="lazy"
                />
                <span className="resource-author-name">{resource.authorName}</span>
              </div>
              <div className="resource-link">Kommt bald</div>
            </div>
          </GlassPanel>
        ))}
      </div>
    </section>
  )
}

