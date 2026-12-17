import './Skills.css'

const skillsData = {
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'C'],
  backend: ['Node.js', 'Spring Boot', 'Strapi', 'Express', 'Fastify', 'FastAPI', 'REST APIs, OAuth, JWT'],
  frontend: ['React', 'React Native', 'Next.js', 'Tailwind CSS'],
  'data & tools': ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Git & GitHub Actions', 'Docker', 'Heroku, AWS S3']
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <h2>Skills & Technologies</h2>
          <p>What I use day to day, at work and in my own projects</p>
        </div>

        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="skill-category">
              <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <div key={skill} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="languages">
          <h3>Spoken Languages</h3>
          <div className="language-list">
            <div className="language-item">
              <span className="language-name">Georgian</span>
              <span className="language-level">Native</span>
            </div>
            <div className="language-item">
              <span className="language-name">English</span>
              <span className="language-level">Fluent</span>
            </div>
            <div className="language-item">
              <span className="language-name">Russian</span>
              <span className="language-level">B2 - Upper Intermediate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}