import { ArrowUpRight, Braces, CircuitBoard, Database, Wrench } from 'lucide-react'

const skillGroups = [
  {
    number: '01',
    title: 'Web development',
    description: 'Building interfaces and the foundations behind them.',
    skills: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React', 'Backend development'],
    icon: Braces,
  },
  {
    number: '02',
    title: 'Data science',
    description: 'Working with data to explore patterns and solve problems.',
    skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
    icon: Database,
  },
  {
    number: '03',
    title: 'Control systems',
    description: 'Modeling and understanding systems that respond to the world.',
    skills: ['MATLAB', 'Simulink', 'PID control', 'State-space modeling'],
    icon: CircuitBoard,
  },
  {
    number: '04',
    title: 'Tools & problem solving',
    description: 'A practical toolkit for turning a challenge into a solution.',
    skills: ['Analytical thinking', 'Git', 'Linux', 'Troubleshooting'],
    icon: Wrench,
  },
]

const Skills = () => (
  <section className="skills section-wrap section-rule" id="skills" aria-labelledby="skills-title">
    <div className="skills-heading">
      <div className="section-heading">
        <p className="eyebrow">02 — What I work with</p>
        <h2 id="skills-title">A toolkit for <span>making things work.</span></h2>
      </div>
      <p className="skills-intro">
        A mix of software, data, and engineering fundamentals—always growing
        through hands-on work and a healthy dose of curiosity.
      </p>
    </div>
    <div className="skill-grid">
      {skillGroups.map(({ number, title, description, skills, icon: Icon }) => (
        <article className="skill-card" key={title}>
          <div className="skill-card-top">
            <span className="skill-number">{number}</span>
            <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul className="skill-tags">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </article>
      ))}
    </div>
    <a className="text-link skills-link" href="#contact">Have a problem to solve? <ArrowUpRight size={16} aria-hidden="true" /></a>
  </section>
)

export default Skills
