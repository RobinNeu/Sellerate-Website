import { Link } from 'react-router-dom'
import { 
  FaLinkedinIn, 
  FaInstagram, 
  FaFacebookF, 
  FaXing, 
  FaYoutube, 
  FaPinterestP 
} from 'react-icons/fa'
import './Footer.css'

export const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-columns">
        <div className="footer-column">
          <h3>Leistungen</h3>
          <ul>
            <li><Link to="/leistungen/social-selling">Social Selling</Link></li>
            <li><Link to="/leistungen/vertriebs-coaching">Vertriebs-Coaching</Link></li>
            <li><Link to="/leistungen/crm">CRM Beratung</Link></li>
            <li><Link to="/leistungen/marketing-automation">Automation</Link></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>Unternehmen</h3>
          <ul>
            <li><Link to="/team">Über uns</Link></li>
            <li><Link to="/karriere">Karriere</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><a href="https://sellerate.de/beratung/" target="_blank" rel="noopener noreferrer">Erstberatung</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Social Media</h3>
          <div className="social-links">
            <a href="https://www.linkedin.com/company/sellerate1/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="https://www.instagram.com/sellerate_de/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com/sellerate.de/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://www.xing.com/pages/sellerate-ug-haftungsbeschraenkt-co-kg" target="_blank" rel="noopener noreferrer" aria-label="Xing">
              <FaXing />
            </a>
            <a href="https://www.youtube.com/channel/UCMya5NU7XSkiGH0cwC7mfLQ?sub_confirmation=1" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <FaYoutube />
            </a>
            <a href="https://www.pinterest.de/sellerate/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <span>© 2025 Sellerate. Kein Bullshit, nur valide Termine.</span>
          <div className="legal-links">
            <Link to="/impressum">Impressum</Link>
            <Link to="/datenschutz">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

