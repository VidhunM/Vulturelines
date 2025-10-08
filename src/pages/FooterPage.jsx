import React from 'react';
import { Link } from 'react-router-dom';
import './FooterPage.css';

const FooterPage = () => {
  const onSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="footer-page">
      <div className="footer-hero">
        <h1>Let’s build your next project</h1>
        <p>
          Scalable web apps, APIs, and cloud-native solutions for fast-moving teams.
        </p>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/service">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li>Custom Web Development</li>
            <li>UI/UX & Front‑end Engineering</li>
            <li>Cloud & DevOps</li>
            <li>API & Systems Integration</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Resources</h3>
          <ul>
            <li><a href="#" rel="noreferrer">Case Studies</a></li>
            <li><a href="#" rel="noreferrer">Blog</a></li>
            <li><a href="#" rel="noreferrer">Careers</a></li>
            <li><a href="#" rel="noreferrer">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-col contact">
          <h3>Contact</h3>
          <ul>
            <li><a href="mailto:contact@vulturelines.com">contact@vulturelines.com</a></li>
            <li><a href="tel:+1234567890">+1 (234) 567‑890</a></li>
            <li>Chennai, IN</li>
          </ul>
          <div className="social">
            <a href="#" aria-label="Facebook"><i className="fa fa-facebook" /></a>
            <a href="#" aria-label="Instagram"><i className="fa fa-instagram" /></a>
            <a href="#" aria-label="Twitter"><i className="fa fa-twitter" /></a>
            <a href="#" aria-label="LinkedIn"><i className="fa fa-linkedin" /></a>
            <a href="#" aria-label="GitHub"><i className="fa fa-github" /></a>
          </div>
        </div>

        <div className="footer-col newsletter">
          <h3>Stay updated</h3>
          <p>Monthly insights on product engineering and cloud best practices.</p>
          <form onSubmit={onSubmit} className="newsletter-form">
            <input type="email" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
          <small>No spam. Unsubscribe anytime.</small>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Vulture Lines. All rights reserved.</p>
      </div>
    </section>
  );
};

export default FooterPage;


