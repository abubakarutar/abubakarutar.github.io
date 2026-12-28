import { ArrowUpRight, Github, Linkedin, Radio } from 'lucide-react'

const profiles = [
  { name: 'GitHub', href: 'https://github.com/abubakarutar', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/abubakarutar', icon: Linkedin },
  { name: 'X', href: 'https://x.com/abubakarutar', icon: Radio },
]

const Contact = () => (
  <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
    <div className="contact-panel">
      <div className="contact-copy">
        <p className="eyebrow">03 — Get in touch</p>
        <h2 id="contact-title">Good ideas start<br />with a <span>conversation.</span></h2>
        <p>
          Interested in engineering, software, or building something useful?
          I’d be glad to connect.
        </p>
      </div>
      <div className="contact-links">
        {profiles.map(({ name, href, icon: Icon }) => (
          <a className="contact-link" href={href} target="_blank" rel="noopener noreferrer" key={name}>
            <span className="contact-link-icon"><Icon size={19} aria-hidden="true" /></span>
            <span>{name}</span>
            <ArrowUpRight size={17} className="contact-link-arrow" aria-hidden="true" />
          </a>
        ))}
      </div>
      <span className="contact-decoration" aria-hidden="true">LET’S BUILD</span>
    </div>
  </section>
)

export default Contact
