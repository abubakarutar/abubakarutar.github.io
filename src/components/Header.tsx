import { ArrowUpRight } from 'lucide-react'

const Header = () => (
  <header className="site-header">
    <nav className="nav-wrap" aria-label="Main navigation">
      <a className="wordmark" href="#home" aria-label="Abubakar Usman Tar, home">
        <span className="wordmark-mark">A</span>
        <span>Abubakar <span className="wordmark-light">Usman Tar</span></span>
      </a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Expertise</a>
        <a href="#contact">Contact</a>
      </div>
      <a className="nav-cta" href="https://github.com/abubakarutar" target="_blank" rel="noopener noreferrer">
        GitHub <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </nav>
  </header>
)

export default Header
