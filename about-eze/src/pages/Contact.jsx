import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx';

const Contact = () => {


  return (
    <>
    <Navbar />
    <div className="body-wrapper">
      <div className="contact-container">
        
        {/* Left Side: Image Section */}
        <div className="image-section animate-fade-left init-hidden">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop" 
            alt="Fashion Models" 
          />
        </div>

        {/* Right Side: Content & Form Section */}
        <div className="content-section">
          <h1 className="main-heading animate-fade-up init-hidden">Contact Me</h1>
          
          <div className="form-and-details-box animate-fade-right init-hidden stagger-1">
            <div className="form-column">
              <form action='https://formspree.io/f/xaqzvnge' method='post'>
                <div className="input-group animate-fade-up init-hidden stagger-1">
                  <label htmlFor="name">Full Name</label>
                  <input name='Full Name' type="text" id="name" required />
                </div>
                <div className="input-group animate-fade-up init-hidden stagger-2">
                  <label htmlFor="email">E-mail</label>
                  <input name='Email' type="email" id="email" required />
                </div>
                <div className="input-group animate-fade-up init-hidden stagger-3">
                  <label htmlFor="message">Message</label>
                  <input name='Message' type="text" id="message" required />
                </div>
                <button type="submit" className="submit-btn btn-pulse">Contact Me</button>
              </form>
            </div>

            <div className="details-column">
              <div className="info-block animate-fade-up init-hidden stagger-4">
                <h3>Contact</h3>
                <p><a href="mailto:hi@fashion.com">ezejiikemba@gmail.com</a></p>
              </div>
              
              <div className="info-block animate-fade-up init-hidden stagger-5">
                <h3>Based in</h3>
                <p>Lagos,<br />Nigeria</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    <Footer />
    </>
  );
};

export default Contact;