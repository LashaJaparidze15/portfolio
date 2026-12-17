import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Lasha Japaridze</span>
            </h1>
            <p className="hero-subtitle">
              Software Developer | Backend & Full-Stack
            </p>
            <p className="hero-description">
              Final-year Software Development student at SETU Carlow and sole
              developer on a live health and wellness platform, working remotely
              on its backend, web dashboards and mobile app. Looking for a
              graduate role for 2027, in Ireland or remote.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="cta-button primary">
                View My Work
              </a>
              <a href="#contact" className="cta-button secondary">
                Get In Touch
              </a>
            </div>
            <div className="hero-social">
              <a href="https://github.com/LashaJaparidze15" target="_blank" rel="noopener noreferrer" className="social-link">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/lasha-japaridze-651144252/" target="_blank" rel="noopener noreferrer" className="social-link">
                LinkedIn
              </a>
              <a href="mailto:lashajapara68@gmail.com" className="social-link">
                Email
              </a>
            </div>
          </div>
           <div className="hero-visual">
            <div className="avatar-image">
              <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Lasha Japaridze" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
