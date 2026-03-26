import { GlassPanel } from '../GlassPanel/GlassPanel'
import './BlogSection.css'

interface BlogPost {
    title: string
    summary: string
    image: string
    badge: string
    link: string
}

const blogPosts: BlogPost[] = [
    {
        title: 'Recap-E-Mails im Sales: Das einfache Framework, das deine Abschlussrate verdoppeln kann',
        summary: 'Nach dem Gespräch ist vor dem Deal – aber nur, wenn du es schaffst, das Momentum aufrechtzuerhalten. Klare, strukturierte Recap-E-Mails sind der Schlüssel.',
        image: 'https://sellerate.de/wp-content/uploads/2025/07/Recap-E-Mails-im-Sales.png',
        badge: 'Framework',
        link: 'https://sellerate.de/recap-e-mails-im-sales/'
    },
    {
        title: 'Social Selling im B2B: Wie du mit LinkedIn gezielt Kunden gewinnst',
        summary: 'Social Selling ist eine moderne Vertriebsstrategie, die besonders im B2B-Bereich auf LinkedIn hilft, Vertrauen aufzubauen und den Verkaufsprozess zu steuern.',
        image: 'https://sellerate.de/wp-content/uploads/2025/03/Social-Selling-B2B-LinkedIn.png',
        badge: 'Social Selling',
        link: 'https://sellerate.de/social-selling-b2b-linkedin/'
    },
    {
        title: 'Erfolgreiche Erstgespräche mit Leads aus der Kaltakquise',
        summary: 'So führst du ein erfolgreiches Erstgespräch mit Leads aus der Kaltakquise – unser Fahrplan für den perfekten Vertriebsstart.',
        image: 'https://sellerate.de/wp-content/uploads/2025/03/erfolgreiche-erstgespraeche-kaltakquise.png',
        badge: 'Vertrieb',
        link: 'https://sellerate.de/erfolgreiche-erstgespraeche-kaltakquise/'
    },
    {
        title: 'Was ist Social Selling? Definition und Tipps',
        summary: 'Begriff, Definition und praxisnahe Tipps für die Umsetzung in deinem B2B-Vertriebsalltag.',
        image: 'https://sellerate.de/wp-content/uploads/2023/06/was-ist-social-selling.png',
        badge: 'Definition',
        link: 'https://sellerate.de/was-ist-social-selling/'
    },
    {
        title: 'Die Zukunft der Content-Erstellung mit KI',
        summary: 'Wie neue Technologien die Art und Weise verändern, wie Inhalte erstellt, präsentiert und konsumiert werden.',
        image: 'https://sellerate.de/wp-content/uploads/2023/04/die-zukunft-der-content-erstellung-mit-ki-2.png',
        badge: 'KI & Tech',
        link: 'https://sellerate.de/zukunft-content-erstellung-ki/'
    },
    {
        title: 'snapADDY Helper: Installation und erste Schritte',
        summary: 'In diesem Beitrag zeigen wir dir, wie du den snapADDY-Helper erfolgreich installierst und effizient in deinen Workflow integrierst.',
        image: 'https://sellerate.de/wp-content/uploads/2022/07/snapADDY-Helper-Blogbeitragsbild.png',
        badge: 'Tutorial',
        link: 'https://sellerate.de/snapaddy-helper/'
    }
]

export const BlogSection = () => {
    return (
        <section className="blog-section" id="blog">
            <div className="section-header">
                <h2 className="section-title">Insights & Blog</h2>
                <p className="section-subtitle">Strategien für den B2B-Vertrieb von morgen</p>
            </div>

            <div className="blog-grid">
                {blogPosts.map((post, index) => (
                    <a
                        key={index}
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="blog-card-link"
                    >
                        <GlassPanel className="blog-card">
                            <div className="blog-card-image-container">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="blog-card-image"
                                    loading="lazy"
                                />
                                <span className="blog-card-badge">{post.badge}</span>
                            </div>
                            <div className="blog-card-content">
                                <h3 className="blog-card-title">{post.title}</h3>
                                <p className="blog-card-summary">{post.summary}</p>
                                <div className="blog-card-footer">
                                    <span className="read-more">Weiterlesen</span>
                                    <svg
                                        className="read-more-icon"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </div>
                            </div>
                        </GlassPanel>
                    </a>
                ))}
            </div>
        </section>
    )
}
