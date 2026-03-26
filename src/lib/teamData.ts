export interface Testimonial {
    author: string
    text: string
}

export interface TeamMember {
    id: string
    name: string
    position: string
    shortDescription: string
    fullBio: string
    image?: string
    linkedinUrl: string
    specialties: string[]
    testimonials: Testimonial[]
}

export const teamMembers: TeamMember[] = [
    {
        id: 'kami-sango',
        name: 'Kami Sango',
        position: 'SDR',
        shortDescription: 'Spezialist für qualifizierte Erstgespräche und Lead-Generierung.',
        fullBio: 'Kami ist unser Experte, wenn es darum geht, aus einem kalten Kontakt ein brennendes Interesse zu machen. Mit seiner empathischen Art und präzisen Bedarfsanalyse legt er den Grundstein für erfolgreiche Vertriebspartnerschaften.',
        image: '/kami.jpg',
        linkedinUrl: '#',
        specialties: ['Lead Qualifizierung', 'Cold Outreach', 'Bedarfsanalyse'],
        testimonials: [
            { author: 'Kevin Hildebrandt', text: 'Kami findet immer den richtigen Ton, egal wie komplex die Branche ist.' },
            { author: 'Christian Kaizik', text: 'Ein absoluter Profi in der Einwandbehandlung.' }
        ]
    },
    {
        id: 'kevin-hildebrandt',
        name: 'Kevin Hildebrandt',
        position: 'SDR',
        shortDescription: 'Experte für B2B-Akquise und Kundenqualifizierung.',
        fullBio: 'Kevin bringt jahrelange Erfahrung im B2B-Sektor mit. Er versteht die Schmerzpunkte von Entscheidungsträgern und weiß genau, wie Sellerate diese lösen kann.',
        image: '/kevin.jpg',
        linkedinUrl: '#',
        specialties: ['B2B Akquise', 'Kundenqualifizierung', 'Sales Strategy'],
        testimonials: [
            { author: 'Robert Girardi', text: 'Kevins Disziplin im Outreach ist ansteckend.' },
            { author: 'Kami Sango', text: 'Seine Herangehensweise an neue Märkte ist extrem strukturiert.' }
        ]
    },
    {
        id: 'robert-girardi',
        name: 'Robert Girardi',
        position: 'SDR',
        shortDescription: 'Fokus auf strategische Kundenansprache und Terminbuchung.',
        fullBio: 'Robert kombiniert strategisches Denken mit einer hohen Schlagzahl. Er ist spezialisiert darauf, komplexe Lösungen verständlich zu kommunizieren.',
        image: '/robert.jpg',
        linkedinUrl: '#',
        specialties: ['Termin-Akquise', 'Storytelling', 'Outbound Sales'],
        testimonials: [
            { author: 'Richard Karpe', text: 'Robert hat ein unglaubliches Gespür für Timing.' },
            { author: 'Kevin Hildebrandt', text: 'Er macht aus jedem Gespräch eine Chance.' }
        ]
    },
    {
        id: 'robin-neu-breitmayer',
        name: 'Robin Neu-Breitmayer',
        position: 'Marketing',
        shortDescription: 'Verantwortlich für Brand Awareness und Marketing-Strategien.',
        fullBio: 'Robin sorgt dafür, dass Sellerate nicht nur gesehen, sondern auch verstanden wird. Er schlägt die Brücke zwischen Sales-Bedürfnissen und kreativen Kampagnen.',
        image: '/robin.jpg',
        linkedinUrl: '#',
        specialties: ['Content Marketing', 'Brand Identity', 'Performance Marketing'],
        testimonials: [
            { author: 'Christian Kaizik', text: 'Robin bringt unsere Vision visuell auf den Punkt.' },
            { author: 'Kathrin Kaizik', text: 'Kreativ, schnell und immer am Puls der Zeit.' }
        ]
    },
    {
        id: 'christian-kaizik',
        name: 'Christian Kaizik',
        position: 'Geschäftsführung',
        shortDescription: 'Visionär für agile Sales Validation und Vertriebsinnovation.',
        fullBio: 'Als Kopf von Sellerate treibt Christian die Innovation im modernen Vertrieb voran. Er glaubt an Daten-getriebene Prozesse kombiniert mit echter menschlicher Interaktion.',
        image: '/christian.jpg',
        linkedinUrl: '#',
        specialties: ['Sales Validation', 'Strategy', 'Business Development'],
        testimonials: [
            { author: 'Alle', text: 'Ein Visionär, der das gesamte Team täglich inspiriert.' }
        ]
    },
    {
        id: 'richard-karpe',
        name: 'Richard Karpe',
        position: 'SDR',
        shortDescription: 'Profi für Signal-basierte Akquise und Peer-to-Peer Outreach.',
        fullBio: 'Richard nutzt modernste Tools und Signale, um genau im richtigen Moment den Kontakt zu suchen. Er ist der Meister der Relevanz.',
        image: '/richard.jpg',
        linkedinUrl: '#',
        specialties: ['Signal-based Sales', 'Automation Integration', 'Prospecting'],
        testimonials: [
            { author: 'Tariq Baig', text: 'Richard findet Datenpunkte, die sonst niemand sieht.' },
            { author: 'Robert Girardi', text: 'Sein Outreach ist immer 100% relevant.' }
        ]
    },
    {
        id: 'tariq-baig',
        name: 'Tariq Baig',
        position: 'IT-Guy',
        shortDescription: 'Technischer Experte für Systeme und Automatisierung.',
        fullBio: 'Tariq ist das Rückgrat unserer technischen Infrastruktur. Ohne ihn laufen unsere Automatisierungen nicht so reibungslos.',
        image: '/tariq.jpg',
        linkedinUrl: '#',
        specialties: ['IT Infrastructure', 'Automations', 'Security'],
        testimonials: [
            { author: 'Richard Karpe', text: 'Tariq baut Lösungen, bevor wir überhaupt wissen, dass wir ein Problem haben.' }
        ]
    },
    {
        id: 'kathrin-kaizik',
        name: 'Kathrin Kaizik',
        position: 'Projektmanagerin',
        shortDescription: 'Koordinierung von Projekten und Kundenbetreuung.',
        fullBio: 'Kathrin hält alle Fäden in der Hand. Sie sorgt dafür, dass unsere Versprechen beim Kunden auch in Top-Qualität ankommen.',
        image: '/katrin.jpg',
        linkedinUrl: '#',
        specialties: ['Project Management', 'Customer Success', 'Operations'],
        testimonials: [
            { author: 'Natalia Hoffmann', text: 'Kathrin behält auch in stressigen Phasen den absoluten Überblick.' }
        ]
    },
    {
        id: 'natalia-hoffmann',
        name: 'Natalia Hoffmann',
        position: 'Sales Consultant',
        shortDescription: 'Beratung für optimale Vertriebsprozesse und Strategien.',
        fullBio: 'Natalia analysiert Vertriebsstrukturen und optimiert sie für maximales Wachstum. Ihre Beratung ist praxisnah und direkt anwendbar.',
        linkedinUrl: '#',
        specialties: ['Sales Consulting', 'Process Optimization', 'Training'],
        testimonials: [
            { author: 'Christian Kaizik', text: 'Natalia deckt Potenziale auf, die andere übersehen.' }
        ]
    }
]
