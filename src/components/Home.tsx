import { ArrowDown, ArrowUpRight, Braces, Cpu, Github, Linkedin, Radio } from 'lucide-react'

const Home = () => (
  <>
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Computer engineering · Systems thinking</p>
        <h1 id="hero-title">I build at the intersection of <span>software</span> and <span>systems.</span></h1>
        <p className="hero-intro">
          I’m Abubakar, a computer engineering student drawn to control systems,
          thoughtful software, and solving practical problems with technology.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">Let’s connect <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="text-link" href="#about">A little about me <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href="https://github.com/abubakarutar" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com/in/abubakarutar" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href="https://x.com/abubakarutar" target="_blank" rel="noopener noreferrer" aria-label="X">
            <Radio size={18} />
          </a>
          <span>Find me around the web</span>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit-core"><Cpu size={42} strokeWidth={1.2} /></div>
        <span className="orbit-node node-one" />
        <span className="orbit-node node-two" />
        <div className="art-caption"><span>01 / 03</span><span>Curiosity → creation</span></div>
        <div className="art-chip"><Braces size={16} /> Engineering mindset</div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>

    <section className="about section-wrap section-rule" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">01 — A bit about me</p>
        <h2 id="about-title">Curious by nature.<br /><span>Engineer by practice.</span></h2>
      </div>
      <div className="about-copy">
        <p>
          My work and studies sit between computing and the physical world. I’m
          especially interested in control systems, backend development, and the
          ways data can turn a complex problem into a clear next step.
        </p>
        <p>
          I enjoy building useful apps, tracing tricky bugs, and learning how
          systems behave. Away from the screen, you’ll often find me playing
          chess or exploring a new idea.
        </p>
        <div className="about-note"><span>Currently exploring</span> Software · Control · Data</div>
      </div>
    </section>
  </>
)

export default Home
