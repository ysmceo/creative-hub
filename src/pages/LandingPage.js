import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Phone, Mail, MapPin, Twitter, Facebook, Linkedin, Share2, Menu, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();
  const { websiteSettings } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const services = [
    {
      number: '01',
      title: 'PRINTING & BRANDING',
      description: 'Our printing and branding services give your business a professional and lasting impression.',
      image: 'https://creativehubng.com/wp-content/uploads/2019/07/case_img_01.jpg'
    },
    {
      number: '02',
      title: 'GRAPHICS DESIGN & BRAND IDENTITY',
      description: 'We create brand systems that communicate who you are and attract the audience you want.',
      image: 'https://creativehubng.com/wp-content/uploads/2021/07/brand-concept-marketing-strategy-unique-design-company-product-brand-recognition-identity-building-isolated-flat-vector-illustration_613284-1082.avif'
    },
    {
      number: '03',
      title: 'WEB DESIGN & DEVELOPMENT',
      description: 'We build websites that do more than just look good — they work hard for your business.',
      image: 'https://creativehubng.com/wp-content/uploads/2024/11/development.jpg'
    },
    {
      number: '04',
      title: 'SEO & DIGITAL CONSULTATION',
      description: 'Our SEO and consultation services ensure your brand gets the attention it deserves online.',
      image: 'https://creativehubng.com/wp-content/uploads/2024/09/team-image.png'
    }
  ];

  const caseStudies = [
    { title: 'Printing & Branding', category: ['Branding', 'Marketing'], image: 'https://creativehubng.com/wp-content/uploads/2019/07/case_img_01.jpg' },
    { title: 'Graphics Design & Brand Identity', category: ['Branding', 'SEO'], image: 'https://creativehubng.com/wp-content/uploads/2021/07/brand-concept-marketing-strategy-unique-design-company-product-brand-recognition-identity-building-isolated-flat-vector-illustration_613284-1082.avif' },
    { title: 'Web Design & Development', category: ['Marketing', 'Web'], image: 'https://creativehubng.com/wp-content/uploads/2024/11/development.jpg' },
    { title: 'Product Development & Brand Strategy', category: ['SEO'], image: 'https://creativehubng.com/wp-content/uploads/2024/09/team-image.png' },
    { title: 'Consultation & Business Support', category: ['Marketing', 'Web'], image: 'https://creativehubng.com/wp-content/uploads/2024/07/home-yoga-illustration.jpg' }
  ];

  const testimonials = [
    { name: 'John Doe', company: 'TechCorp', text: 'ysmceo hub transformed our brand completely. Their attention to detail is unmatched!' },
    { name: 'Jane Smith', company: 'Fashion Brand', text: 'From concept to launch, they delivered beyond our expectations. Highly recommended!' },
    { name: 'Mike Johnson', company: 'StartUp Inc', text: 'Professional, creative, and results-driven. Our website traffic increased by 200%!' }
  ];

  const filteredCaseStudies = activeFilter === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.category.includes(activeFilter));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will contact you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleLoginClick = () => {
    navigate('/dashboard');
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h2>{websiteSettings.siteName.toUpperCase()}</h2>
            </div>
            
            <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact Us</a>
              <button className="login-btn" onClick={handleLoginClick}>
                Login to Dashboard
              </button>
            </nav>

            <div className="header-right">
              <div className="contact-info">
                <span className="contact-label">Contact:</span>
                <div className="contact-details">
                  <a href={`tel:${websiteSettings.contactPhone}`} className="contact-item">
                    <Phone size={16} />
                    <span>{websiteSettings.contactPhone}</span>
                  </a>
                  <a href={`mailto:${websiteSettings.contactEmail}`} className="contact-item">
                    <Mail size={16} />
                    <span>{websiteSettings.contactEmail}</span>
                  </a>
                </div>
              </div>
              <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-subtitle">{websiteSettings.tagline}</p>
              <h1 className="hero-title">{websiteSettings.heroTitle}</h1>
              <p className="hero-description">
                {websiteSettings.heroSubtitle}
              </p>
              <div className="hero-buttons">
                <a href="#about" className="btn btn-primary">More About Us</a>
                <a href="#contact" className="btn btn-secondary">Contact Today</a>
              </div>
            </div>
            <div className="hero-image">
              <img 
                src="https://creativehubng.com/wp-content/uploads/2024/09/hero-branding1.png" 
                alt="Creative Hub Branding" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <div className="service-card">
            <div className="service-card-image">
              <img 
                src="https://creativehubng.com/wp-content/uploads/2019/07/case_img_01.jpg" 
                alt="Printing & Branding Services" 
              />
            </div>
            <div className="service-card-content">
              <h3>Printing & Branding</h3>
              <p>From business cards to billboards, we deliver premium printing and branding materials that make your brand unforgettable.</p>
            </div>
          </div>
          <div className="service-card">
            <div className="service-card-image">
              <img 
                src="https://creativehubng.com/wp-content/uploads/2021/07/brand-concept-marketing-strategy-unique-design-company-product-brand-recognition-identity-building-isolated-flat-vector-illustration_613284-1082.avif" 
                alt="Graphics Design & Brand Identity" 
              />
            </div>
            <div className="service-card-content">
              <h3>Graphics Design & Brand Identity</h3>
              <p>Our branding process helps your business look professional, consistent, and memorable.</p>
            </div>
          </div>
          <div className="service-card">
            <div className="service-card-image">
              <img 
                src="https://creativehubng.com/wp-content/uploads/2024/11/development.jpg" 
                alt="Web Design & Development" 
              />
            </div>
            <div className="service-card-content">
              <h3>Web Design & Development</h3>
              <p>We build responsive, fast, and conversion-ready websites that position your business for digital success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section id="about" className="approach-section">
        <div className="container">
          <div className="approach-content-wrapper">
            <div className="approach-text">
              <p className="section-label">Care Features</p>
              <h2 className="section-title">Our Approach:</h2>
              <div className="approach-grid">
                <div className="approach-item">
                  <CheckCircle2 className="approach-icon" />
                  <h3>Listen & Understand</h3>
                  <p>We study your brand, market, and goals.</p>
                </div>
                <div className="approach-item">
                  <CheckCircle2 className="approach-icon" />
                  <h3>Design & Build</h3>
                  <p>We create stunning visuals and functional solutions.</p>
                </div>
                <div className="approach-item">
                  <CheckCircle2 className="approach-icon" />
                  <h3>Launch & Grow</h3>
                  <p>We implement strategies that drive visibility and sales.</p>
                </div>
              </div>
              <p className="approach-tagline">
                At ysmceo hub, we don't just deliver designs — we deliver growth.
              </p>
            </div>
            <div className="approach-image">
              <img 
                src="https://creativehubng.com/wp-content/uploads/2019/09/home2_img_06.png" 
                alt="Creative Hub Team" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <div className="why-choose-content">
            <div className="why-choose-left">
              <div className="why-choose-image">
                <img 
                  src="https://creativehubng.com/wp-content/uploads/2019/09/home2_img_071.png" 
                  alt="Creative Hub Services" 
                />
              </div>
            </div>
            <div className="why-choose-right">
              <p className="section-label">Our Services</p>
              <h2>Why Choose Us</h2>
              <p className="subtitle">We're your growth partner.</p>
              
              <div className="features-list">
                <div className="feature-item">
                  <h3>Full-Service Approach</h3>
                  <p>From printing to web — all your creative needs in one place.</p>
                </div>
                <div className="feature-item">
                  <h3>Results-Driven</h3>
                  <p>Every design and campaign is built for growth and conversion.</p>
                </div>
                <div className="feature-item">
                  <h3>Experienced Team</h3>
                  <p>We've led and contributed to digital projects like ysm studio, LearnASkill, ysm fashion, and more.</p>
                </div>
              </div>
              
              <a href="#services" className="btn btn-primary">Discover More</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section id="services" className="services-detail-section">
        <div className="container">
          <p className="section-label">Our Services</p>
          <h2 className="section-title">We Provide Best<br />Digital Services</h2>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-detail-card">
                {service.image && (
                  <div className="service-detail-image">
                    <img src={service.image} alt={service.title} />
                  </div>
                )}
                <div className="service-detail-content">
                  <span className="service-number">{service.number}.</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ArrowRight className="service-arrow" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a href="#contact" className="btn btn-primary">Discover More</a>
          </div>
        </div>
      </section>

      {/* Experience/Stats */}
      <section className="experience-section">
        <div className="container">
          <div className="experience-content">
            <div className="experience-left">
              <p className="section-label">Experience</p>
              <h2>We're not just a design agency</h2>
              <p>
                We understand that every brand has a story, and our mission is to help you tell that story beautifully and strategically — across all platforms, from print materials to your website and online presence.
              </p>
              <p style={{ marginTop: '20px' }}>
                Our team has successfully delivered projects for ysm studio, LearnASkill, ysm fashion, and numerous other brands, helping them achieve their creative and business goals.
              </p>
            </div>
            <div className="experience-right">
              <div className="experience-image">
                <img 
                  src="https://creativehubng.com/wp-content/uploads/2019/09/home_img-05.png" 
                  alt="Creative Hub Experience" 
                />
              </div>
              <div className="skill-bars-wrapper">
                <div className="skill-bar">
                  <div className="skill-info">
                    <span>SEO & DIGITAL CONSULTATION</span>
                    <span>90%</span>
                  </div>
                  <div className="skill-progress">
                    <div className="skill-fill" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className="skill-bar">
                  <div className="skill-info">
                    <span>WEB DESIGN & DEVELOPMENT</span>
                    <span>89%</span>
                  </div>
                  <div className="skill-progress">
                    <div className="skill-fill" style={{ width: '89%' }}></div>
                  </div>
                </div>
                <div className="skill-bar">
                  <div className="skill-info">
                    <span>GRAPHICS DESIGN & BRAND IDENTITY</span>
                    <span>95%</span>
                  </div>
                  <div className="skill-progress">
                    <div className="skill-fill" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '40px' }}>
            <a href="#contact" className="btn btn-primary">Discover More</a>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {websiteSettings.featureToggles?.enableCaseStudies !== false && (
        <section className="case-studies-section">
          <div className="container">
            <p className="section-label">Previous Projects</p>
            <h2 className="section-title">Our Case Studies</h2>
            
            <div className="filter-buttons">
              {['All', 'Branding', 'Marketing', 'SEO', 'Web'].map(filter => (
                <button
                  key={filter}
                  className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            
            <div className="case-studies-grid">
              {filteredCaseStudies.map((study, index) => (
                <div key={index} className="case-study-card">
                  <div className="case-study-image">
                    {study.image.startsWith('http') ? (
                      <img src={study.image} alt={study.title} />
                    ) : (
                      <span>{study.image}</span>
                    )}
                  </div>
                  <h3>{study.title}</h3>
                  <p className="case-study-category">{study.category.join(' • ')}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {websiteSettings.featureToggles?.enableTestimonials !== false && (
        <section className="testimonials-section">
          <div className="container">
            <p className="section-label">Testimonials</p>
            <h2 className="section-title">What Our Client's Say</h2>
            
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card">
                  <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-left">
              <h2>Contact Us</h2>
              <h3>READY TO BUILD YOUR BRAND?</h3>
              <p>
                Your business deserves to be seen, heard, and remembered. At ysmceo hub, we help you build a brand that stands out — both online and offline.
              </p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <input
                  type="text"
                  placeholder="Your Name*"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="5"
                ></textarea>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
            <div className="contact-right">
              <p>
                We understand that every brand has a story, and our mission is to help you tell that story beautifully and strategically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <h3>YSMCEO HUB</h3>
              <p>Building brands that stand out.</p>
              <div className="social-links">
                {websiteSettings.twitter && <a href={websiteSettings.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter size={20} /></a>}
                {websiteSettings.facebook && <a href={websiteSettings.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>}
                {websiteSettings.linkedin && <a href={websiteSettings.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>}
                {websiteSettings.instagram && <a href={websiteSettings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Share2 size={20} /></a>}
              </div>
            </div>
            
            <div className="footer-col">
              <h4>Contacts</h4>
              <div className="contact-info">
                <p><Phone size={16} /> {websiteSettings.contactPhone}</p>
                <p><Mail size={16} /> {websiteSettings.contactEmail}</p>
                <p><MapPin size={16} /> {websiteSettings.address}</p>
              </div>
            </div>
            
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">SEO Marketing</a></li>
                <li><a href="#services">SEO Services</a></li>
                <li><a href="#services">Pay Per Click</a></li>
                <li><a href="#services">Social Media</a></li>
                <li><a href="#services">SEO Audit</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Quick Link</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2025 – YSMCEO HUB All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
