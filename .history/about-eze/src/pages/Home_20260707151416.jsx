import '../Pages.css';
import Navbar from '../components/Navbar';
import Journey from '../assets/journey.jfif';
import Face from '../assets/resized-face.jpg';
import Booking from '../assets/booking.jfif'
import Footer from '../components/Footer.jsx'
import {Link} from 'react-router-dom'
import Ecom from '../assets/ecom.jfif'



const Home = () => {

// Skiil Section JS
    const frontendSkills = [
    { name: 'REACT / NEXT.JS', level: '95%' },
    { name: 'TAILWIND CSS / UI DESIGN', level: '98%' },
    { name: 'TYPESCRIPT', level: '90%' },
  ];

  const backendSkills = [
    { name: 'NODE.JS / EXPRESS', level: '92%' },
    { name: ' MONGODB', level: '88%' },
    { name: 'JAVASCRIPT', level: '85%' },
  ];


    return(
        <>
            <Navbar />
            <section className="hero-container">
                <div className="hero-content">
                    <p className="hero-overline animate-fade-up init-hidden" style={{animationDelay: '0.2s'}}>DIGITAL ALCHEMIST</p>
                    
                    <h1 className="hero-title animate-fade-up init-hidden" style={{animationDelay: '0.4s'}}>
                    Hi, I’m <span className="hero-gradient-text animate-gradient-text">Ezeji Ikemba (Neze)</span>
                    </h1>
                    
                    <p className="hero-description animate-fade-up init-hidden" style={{animationDelay: '0.6s'}}>
                    Full Stack Developer crafting technical precision with creative fluidity. 
                    I build immersive digital experiences where code meets high-end editorial design.
                    </p>
                    
                    <div className="hero-button-group animate-fade-up init-hidden" style={{animationDelay: '0.8s'}}>
                    <button className="btn-primary btn-pulse">VIEW PROJECTS</button>
                    <button className="btn-secondary btn-pulse">HIRE ME</button>
                    </div>
                </div>
            </section>
             {/* The Jouney Section  */}
             <section id="the-story">
                <main>
                    <div className="story-img img-zoom animate-fade-left init-hidden">
                    {/* Ensure the path is correct relative to your public folder or source */}
                    <img src={Journey} alt="Story behind the code" />
                    </div>

                    <div className="story-div">
                    <h1 className="animate-fade-right init-hidden stagger-1">
                        The Story Behind <span>The Code</span>
                    </h1>
                    
                    <p className="animate-fade-up init-hidden stagger-2">
                        I don't just code; I orchestrate digital environments. 
                        My journey began at the intersection of logic and aesthetics, 
                        leading me to master the full stack while never losing 
                        sight of the user's emotional experiences.
                    </p>
                    
                    <p className="animate-fade-up init-hidden stagger-3">
                        Based on the philosophy of the "Digital Alchemist," I 
                        transform raw requirements into gold-standard interfaces. 
                        Every project is an opportunity to push the boundaries of 
                        what's possible in the browser.
                    </p>

                    <div id="ioe" className="animate-fade-up init-hidden stagger-4">
                        <div className="hioe">
                        <h3>2+</h3>
                        <h3>4+</h3>
                        </div>
                        
                        <div className="pioe">
                        <p>YEARS OF EXPERIENCE</p>
                        <p>PROJECTS DELIVERED</p>
                        </div>
                    </div>
                    </div>
                </main>
            </section>
            {/* Skill Section */}

            <section id="services" className="skills-container">
                {/* Header Row */}
                <div className="skills-header">
                    <h2 className="skills-main-title animate-fade-up init-hidden">
                    Technological <span className="skills-gradient-text animate-gradient-text">Arsenal</span>
                    </h2>
                    <p className="skills-overline animate-fade-up init-hidden stagger-1">FULL-STACK CAPABILITY</p>
                </div>

                {/* Cards Grid */}
                <div className="skills-grid">
                    
                    {/* Frontend Card */}
                    <div className="skills-card animate-scale init-hidden stagger-2">
                    <div className="card-title-row">
                        <svg className="card-icon icon-purple-light animate-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                        </svg>
                        <h3>Frontend Engineering</h3>
                    </div>
                    <div className="skills-list">
                        {frontendSkills.map((skill, index) => (
                        <div key={index} className="skill-item animate-fade-up init-hidden" style={{animationDelay: `${0.3 + index * 0.15}s`}}>
                            <div className="skill-info">
                            <span className="skill-name">{skill.name}</span>
                            <span className="skill-percentage">{skill.level}</span>
                            </div>
                            <div className="progress-bar-bg">
                            <div className="progress-bar-fill fill-purple-light" style={{ width: skill.level }}></div>
                            </div>
                        </div>
                        ))}
                    </div>
                    </div>

                    {/* Backend Card */}
                    <div className="skills-card animate-scale init-hidden stagger-4">
                    <div className="card-title-row">
                        <svg className="card-icon icon-purple-dark animate-float" style={{animationDelay: '0.5s'}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
                        </svg>
                        <h3>Backend Architecture</h3>
                    </div>
                    <div className="skills-list">
                        {backendSkills.map((skill, index) => (
                        <div key={index} className="skill-item animate-fade-up init-hidden" style={{animationDelay: `${0.5 + index * 0.15}s`}}>
                            <div className="skill-info">
                            <span className="skill-name">{skill.name}</span>
                            <span className="skill-percentage">{skill.level}</span>
                            </div>
                            <div className="progress-bar-bg">
                            <div className="progress-bar-fill fill-purple-dark" style={{ width: skill.level }}></div>
                            </div>
                        </div>
                        ))}
                    </div>
                    </div>

                </div>
            </section>
            {/* Skill Section */}

            </section>
            {/* Skill Section */}

            <section id="work" className="worked-for-section">
      <div className="worked-for-container">
        <h2 className="section-title">Projects I've Worked On</h2>
        
        <div className="projects-grid">
          
          {/* Box 1 */}
          <div className="project-card">
            <div className="project-image-wrapper">
              <img 
                src={Face} 
                alt="E-Commerce Dashboard" 
                className="project-image" 
              />
            </div>
            <div className="project-details">
              <h3 className="project-name">E-Commerce Dashboard</h3>
              <a 
                href="https://example.com/project-one" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link-icon"
                aria-label="Preview E-Commerce Dashboard"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Box 2 */}
          <div className="project-card">
            <div className="project-image-wrapper">
              <img 
                src={Booking} 
                alt="Fitness Tracker App" 
                className="project-image" 
              />
            </div>
            <div className="project-details">
              <h3 className="project-name">Figma Design</h3>
              <a 
                href="https://www.figma.com/design/cfMVqxGV49YRcfXeJbvju9/ikembannabueze-s-team-library?node-id=3311-2&t=UmfSvrlw7XaaB7b4-1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link-icon"
                aria-label="Preview Fitness Tracker App"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Box 3 */}
          <div className="project-card">
            <div className="project-image-wrapper">
              <img 
                src={Ecom}
                alt="AI Chat Interface" 
                className="project-image" 
              />
            </div>
            <div className="project-details">
              <h3 className="project-name">ECommerce</h3>
              <a 
                href="https://ikebobo11.github.io/Final-Project/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link-icon"
                aria-label="Preview AI Chat Interface"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Box 4 */}
          <div className="project-card">
            <div className="project-image-wrapper">
              <img 
                src="https://via.placeholder.com/400x250" 
                alt="Recipe Finder Platform" 
                className="project-image" 
              />
            </div>
            <div className="project-details">
              <h3 className="project-name">Netflix clone</h3>
              <a 
                href="https://example.com/project-four" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link-icon"
                aria-label="Preview Recipe Finder Platform"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Box 5 */}
          <div className="project-card">
            <div className="project-image-wrapper">
              <img 
                src="https://via.placeholder.com/400x250" 
                alt="Crypto Wallet UX" 
                className="project-image" 
              />
            </div>
            <div className="project-details">
              <h3 className="project-name">Linkdin clone</h3>
              <a 
                href="https://example.com/project-five" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link-icon"
                aria-label="Preview Crypto Wallet UX"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
    {/* Contact form section */}
            {/* <section id="contact">
                <div className="page-wrapper">
      <div className="contact-container">
        <h2>Get in touch</h2>
        <p>Have a question or want to work together? Drop us a message.</p>
        
        <form action="#" method="POST">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              placeholder="Your name" 
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com" 
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              name="message" 
              placeholder="How can we help you?" 
              required
            ></textarea>
          </div>
          
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
    </section> */}
    <Link to='/contact' style={{textDecoration:'none', borderRadius:'20px', padding:'30px', display:'block', maxWidth:'200px',
      marginBlock:'20px', marginInline:'auto', textAlign:'center', backgroundColor:'blue', color:'white'}}>Contact Me</Link>
    <Footer />

    
        </>
    )
}

export default Home