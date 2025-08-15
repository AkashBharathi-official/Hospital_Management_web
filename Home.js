import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';
import ChatBot from '../components/ChatBot';

function Home() {
  const navigate = useNavigate();
  const goToSpecialists = () => navigate('/specialists');
  const goToProfile = () => navigate('/profile');
  const goToBooking = () => navigate('/book');

  return (
    <div className="home-container">
      {/* Top Navigation */}
      <div className="home-header">
        <div className="hospital-name">🏥 AB Hospitals</div>
        <div className="nav-buttons">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
          <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>About</button>
          <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Contact</button>
          <button onClick={goToSpecialists}>Specialists</button>
          <button onClick={goToProfile}>Profile</button>
          <button onClick={goToBooking}>Book Appointment</button>
        </div>
      </div>

      {/* Hero Banner */}
<div className="hero-section">
  <div className="hero-content">
    <div className="hero-text">
      <h1>Welcome to AKASH BHARATHI Hospitals</h1>
      <p>Trusted care for every stage of life.</p>
    </div>
    <div className="hero-image">
      <img
  src="/apollo-banner.webp"
  alt="Doctor"
  className="hero-doctor-img"
/>
    </div>
  </div>
</div>

      {/* About Us */}
      <section id="about" className="about-section">
        <h2>About AKASH BHARATHI Hospitals</h2>
        <p>For over 25 years, AB Hospitals has delivered compassionate care with advanced technology and expert doctors. Our commitment to patient wellness and innovation makes us a trusted healthcare destination.</p>
      </section>

      {/* Health Tips Section */}
      <section className="tips-section">
        <h2>🩺 Daily Health Tips</h2>
        <ul>
          <li>🧘 Stay active for at least 30 minutes daily.</li>
          <li>💧 Drink 8 glasses of water a day.</li>
          <li>🥦 Include fruits and vegetables in every meal.</li>
          <li>🛌 Sleep 7-8 hours every night.</li>
          <li>🧠 Practice mindfulness or meditation to reduce stress.</li>
        </ul>
      </section>

      {/* Facilities Section */}
      <section className="facilities-section">
        <h2>🏨 World-Class Facilities</h2>
        <div className="facilities-grid">
          <div className="facility-card">🚑 24/7 Emergency</div>
          <div className="facility-card">🩻 MRI & CT Scan</div>
          <div className="facility-card">🏥 ICU & NICU</div>
          <div className="facility-card">🧪 Lab Services</div>
          <div className="facility-card">💉 Vaccination Units</div>
          <div className="facility-card">🩺 Online Consultations</div>
        </div>
      </section>

      {/* Chatbot */}
      <div className="chatbot-wrapper">
        <ChatBot />
      </div>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2>📬 Contact Us</h2>
        <p>Have any questions? Send us a message!</p>
        <form onSubmit={(e) => { e.preventDefault(); alert('📩 Message sent!'); e.target.reset(); }}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message..." required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer-section">
        <p>📍 123 Health Street, Chennai, India | ☎️ 1800-123-456 | ✉️ contact@abdhospitals.com</p>
        <p>&copy; 2025 ABD Hospitals. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;