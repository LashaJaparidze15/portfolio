import './Projects.css'

const projectsData = [
  {
    id: 'summitcast',
    title: 'SummitCast',
    description: 'My final-year project. Takes a hiking route and a start time, works out when you will reach each point, and flags unsafe sections using the Met Éireann forecast for that place and time. Every warning shows the rule behind it. 37 automated tests.',
    tags: ['Java 21', 'Spring Boot', 'React', 'Leaflet', 'JUnit 5'],
    link: 'https://github.com/LashaJaparidze15/summitcast',
    color: '#667eea'
  },
  {
    id: 'dublin-bikes',
    title: 'Dublin Bikes Predictor',
    description: 'Predicts how many bikes each station will have up to an hour ahead. Trained on 18 months of station and weather data, it beats the "nothing changes" baseline by 13% at 60 minutes. Live predictions are logged and checked against what happened.',
    tags: ['Python', 'LightGBM', 'FastAPI', 'PostgreSQL', 'Streamlit'],
    link: 'https://github.com/LashaJaparidze15/dublin-bikes-predictor',
    website: 'https://dublin-bikes-predictor-xemaugbi5xtyxcss4hkhzs.streamlit.app/',
    color: '#4facfe'
  },
  {
    id: 'endzela',
    title: 'Endzela',
    description: 'A hub that lets AI coding agents on different machines build one project together, with a shared task board, file locking, reviewed API contracts and a live room where people can follow and step in. Built with one collaborator.',
    tags: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MCP'],
    website: 'https://hub-production-6e86.up.railway.app',
    color: '#764ba2'
  },
  {
    id: 'fastify',
    title: 'Open Source: Fastify',
    description: 'Fixed a bug in @fastify/http-proxy where invalid characters in an upstream response header crashed the whole proxied request. Merged by Fastify\'s lead maintainer and shipping in the published package.',
    tags: ['Open Source', 'Node.js', 'Fastify', 'Merged PR'],
    link: 'https://github.com/fastify/fastify-http-proxy/pull/472',
    color: '#e91e63'
  },
  {
    id: 'bizfinder',
    title: 'bizfinder.ie',
    description: 'Irish business directory covering 46,000+ businesses in all 26 counties. A scraping pipeline merges duplicate records across sources, behind a server-rendered website, a mobile app and an API. Built with one other developer.',
    tags: ['Next.js', 'TypeScript', 'Fastify', 'Expo', 'Supabase', 'Stripe'],
    link: 'https://github.com/LashaJaparidze15/bizfinder-ie',
    color: '#10b981'
  },
  {
    id: 'devconnect',
    title: 'DevConnect',
    description: 'Developer networking platform with user profiles, direct messages and real-time chat over WebSockets.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    link: 'https://github.com/LashaJaparidze15/devconnect',
    color: '#f093fb'
  }
]

const earlierProjects = [
  { title: 'Buddy', detail: 'daily planner, React and FastAPI', link: 'https://github.com/LashaJaparidze15/Buddy' },
  { title: 'Car Rental System', detail: 'PHP and MySQL', link: 'https://github.com/LashaJaparidze15/car-rental-company' },
  { title: 'Purchase Manager', detail: 'Java and Swing', link: 'https://github.com/LashaJaparidze15/purchase-manager' },
  { title: 'Surviving the Jungle', detail: 'game in 68000 assembly', link: 'https://github.com/LashaJaparidze15/surviving-the-jungle' }
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p>What I am working on now, plus the best of what came before</p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header" style={{ borderTopColor: project.color }}>
                <h3>{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag" style={{ borderColor: project.color }}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    View on GitHub →
                  </a>
                )}
                {project.website && (
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className="project-link">
                    View Live →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="earlier-projects">
          <strong>Earlier projects:</strong>
          {earlierProjects.map((project) => (
            <span key={project.title}>
              <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}</a> ({project.detail})
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
