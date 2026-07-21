// import React from 'react';

import '../Pages.css'
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import MySelf from '../assets/My-self.png'


const AboutMe = () => {
  return (
    <>
    <Navbar />
 
    <div className="about-wrapper">
      <div className="about-container">
        
        {/* Left Side: Content Section */}
        <div className="text-section">
          <h1 className="greeting-heading animate-fade-left init-hidden">
            Neze <span className="wave-emoji animate-float" role="img" aria-label="waving hand">👋🏽</span>
          </h1>
          
          <p className="animate-fade-up init-hidden stagger-1" style={{color:'white' }}>

            ## About Me

Hi, I'm **Ezeji Ikemba Nnabueze**, a web developer and digital entrepreneur passionate about technology and innovation. I specialize in creating modern, responsive websites and helping businesses build a strong online presence.

With experience in web development, graphic design, digital marketing, and branding, I enjoy turning ideas into practical digital solutions. I am constantly learning new technologies and improving my skills to deliver high-quality results for clients and businesses.

My goal is simple: **use technology to help brands grow and succeed online.**

          </p>
        </div>

        {/* Right Side: Image Section */}
        <div className="profile-image-section animate-fade-right init-hidden stagger-2">
          <img 
            src={MySelf}
            alt="Devasya looking upwards" 
            className="profile-img"
          />
        </div>

      </div>
    </div>
       <Footer />
    </>
  );
};

export default AboutMe;