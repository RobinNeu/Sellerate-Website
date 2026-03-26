import { Routes, Route } from 'react-router-dom'
import { Aurora } from './components/Aurora/Aurora'
import { HeroSection } from './components/HeroSection/HeroSection'
import { ShredderSection } from './components/ShredderSection/ShredderSection'
import { SignalSection } from './components/SignalSection/SignalSection'
import { ListenSection } from './components/ListenSection/ListenSection'
import { TeamSection } from './components/TeamSection/TeamSection'
import { ProcessSection } from './components/ProcessSection/ProcessSection'
import { EvidenceSection } from './components/EvidenceSection/EvidenceSection'
import { ProofSection } from './components/ProofSection/ProofSection'
import { ChecklistSection } from './components/ChecklistSection/ChecklistSection'
import { Footer } from './components/Footer/Footer'
import CardNav from './components/CardNav/CardNav'
import { BlogPreview } from './components/BlogPreview/BlogPreview'
import { BlogPage } from './components/BlogPage/BlogPage'
import { TeamPage } from './components/TeamPage/TeamPage'
import { TeamMemberPage } from './components/TeamMemberPage/TeamMemberPage'
import { SocialSellingPage } from './components/SocialSellingPage/SocialSellingPage'
import { VertriebsCoachingPage } from './components/VertriebsCoachingPage/VertriebsCoachingPage'
import { CRMPage } from './components/CRMPage/CRMPage'
import { MarketingAutomationPage } from './components/MarketingAutomationPage/MarketingAutomationPage'
import { BeratungPage } from './components/BeratungPage/BeratungPage'
import { TerminKalkulatorPage } from './components/TerminKalkulatorPage/TerminKalkulatorPage'
import { CareerPage } from './components/CareerPage/CareerPage'
import { BlogPostPage } from './components/BlogPostPage/BlogPostPage'
import { LegalPage } from './components/LegalPage/LegalPage'
import { AuftragsdurchsatzPage } from './components/AuftragsdurchsatzPage/AuftragsdurchsatzPage'
import { CaseStudyPage } from './components/CaseStudyPage/CaseStudyPage'

const navItems = [
  {
    label: "Über uns",
    bgColor: "#0D0716",
    textColor: "#fff",
    links: [
      { label: "Startseite", ariaLabel: "Zur Startseite", href: "/" },
      { label: "Team", ariaLabel: "Über uns", href: "/team" }
    ]
  },
  {
    label: "Leistungen",
    bgColor: "#170D27",
    textColor: "#fff",
    links: [
      { label: "Social Selling", ariaLabel: "Leadgenerierung via Social Selling", href: "/leistungen/social-selling" },
      { label: "Vertriebs-Coaching", ariaLabel: "Vertriebs-Coaching", href: "/leistungen/vertriebs-coaching" },
      { label: "CRM Beratung", ariaLabel: "CRM Beratung und Einrichtung", href: "/leistungen/crm" },
      { label: "Automation", ariaLabel: "Marketing Automation", href: "/leistungen/marketing-automation" },
      { label: "Kalkulator", ariaLabel: "Termin-Kalkulator", href: "/termin-kalkulator" }
    ]
  },
  {
    label: "Branchen",
    bgColor: "#1C112E",
    textColor: "#fff",
    links: [
      { label: "Agenturen", ariaLabel: "Agenturen", href: "/branchen/agenturen" },
      { label: "IT", ariaLabel: "IT", href: "/branchen/it" },
      { label: "Maschinenbau", ariaLabel: "Maschinenbau", href: "/branchen/maschinenbau" }
    ]
  },
  {
    label: "Mehr",
    bgColor: "#271E37",
    textColor: "#fff",
    links: [
      { label: "Blog", ariaLabel: "Blog", href: "/blog" },
      { label: "Jobs", ariaLabel: "Jobs", href: "/karriere" }
    ]
  }
];

function App() {
  return (
    <>
      <div className="aurora-global">
        <Aurora
          colorStops={['#00E1FF', '#7C5CFF', '#FF4EA3']}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>
      <CardNav
        logo="/logo.png"
        logoAlt="Sellerate Logo"
        items={navItems}
        baseColor="#000"
        menuColor="#fff"
        buttonBgColor="#fff"
        buttonTextColor="#000"
        ctaText="Erstberatung"
        ctaHref="/beratung"
        ease="power3.out"
      />
      <main className="main-container">
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <ShredderSection />
              <SignalSection />
              <ListenSection />
              <TeamSection />
              <ProcessSection />
              <EvidenceSection />
              <ProofSection />
              <BlogPreview />
              <ChecklistSection />
            </>
          } />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:id" element={<TeamMemberPage />} />
          <Route path="/leistungen/social-selling" element={<SocialSellingPage />} />
          <Route path="/leistungen/vertriebs-coaching" element={<VertriebsCoachingPage />} />
          <Route path="/leistungen/crm" element={<CRMPage />} />
          <Route path="/leistungen/marketing-automation" element={<MarketingAutomationPage />} />
          <Route path="/beratung" element={<BeratungPage />} />
          <Route path="/termin-kalkulator" element={<TerminKalkulatorPage />} />
          <Route path="/karriere" element={<CareerPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/branchen/maschinenbau" element={<AuftragsdurchsatzPage />} />
          <Route path="/case-study" element={<CaseStudyPage />} />
          <Route path="/:type" element={<LegalPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
