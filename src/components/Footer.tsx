import { ArrowUpRight, ArrowUp } from 'lucide-react'

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <a className="footer-wordmark" href="#home">AUT<span>.</span></a>
      <p>Curious about systems. Serious about solutions.</p>
      <div className="footer-meta">
        <a href="https://github.com/abubakarutar" target="_blank" rel="noopener noreferrer">
          Made with curiosity <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <span>© {new Date().getFullYear()} Abubakar Usman Tar</span>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={16} /></a>
      </div>
    </div>
  </footer>
)

export default Footer
