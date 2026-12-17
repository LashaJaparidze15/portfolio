import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              I'm a final-year Software Development student at SETU Carlow, graduating in 2027. Alongside my degree I work remotely as a freelance developer for activ.ie, where I look after the Strapi backend, three React dashboards and the React Native app, working directly with the CEO.
            </p>
            <p>
              Outside of code, I'm a national essay writing competition winner, a national intellectual games champion
              and a member of the university Jiu-Jitsu club.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <h4>Education</h4>
                <p>SETU Carlow, BSc (Hons) Software Development (2023-2027)</p>
                <p className="small">Year 3: 75% | Year 2: 74%</p>
              </div>
              <div className="highlight-item">
                <h4>Experience</h4>
                <ul>
                  <li>Software Developer (Freelance, remote) - activ.ie (Feb 2026-Present)</li>
                  <li>Supervisor - Eddie Rocket's (Sep 2026-Present)</li>
                  <li>Warehouse Operative - Team Obair, Dublin (May 2024-Feb 2026)</li>
                </ul>
              </div>
            </div>

            <div className="achievements">
              <h3>Key Achievements</h3>
              <ul>
                <li> National essay writing competition winner</li>
                <li> National intellectual games "Battle of Brains" winner</li>
                <li> National golden medal for academic excellence</li>
              </ul>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-box">
              <h3>75%</h3>
              <p>Third Year Result</p>
            </div>
            <div className="stat-box">
              <h3>7</h3>
              <p>Programming Languages</p>
            </div>
            <div className="stat-box">
              <h3>3</h3>
              <p>Languages Spoken</p>
            </div>
            <div className="stat-box">
              <h3>6</h3>
              <p>Health Platforms Integrated</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
