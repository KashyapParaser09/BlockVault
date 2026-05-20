import React, { useState } from 'react';
import { ShieldCheck, KeyRound, Globe, Users, ArrowRight, Lock, Server, Menu, X, ChevronDown } from 'lucide-react';
import './Home.css';

// Helper component for FAQ items
const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <button onClick={() => setIsOpen(!isOpen)} className="faq-question">
        <span>{question}</span>
        <ChevronDown
          className={`faq-chevron ${isOpen ? 'open' : ''}`}
          size={24}
        />
      </button>
      <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
        <p>{answer}</p>
      </div>
    </div>
  );
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // We no longer need the handleConnectAndRedirect function here,
  // as the Vault page will handle the connection automatically.

  const features = [
    { icon: <Lock size={32} />, title: "Decentralized Vault", description: "Your encrypted data is stored across a distributed network, eliminating single points of failure and censorship." },
    { icon: <KeyRound size={32} />, title: "Cryptographic Security", description: "We use state-of-the-art, end-to-end encryption. Only you can access your passwords with your master key." },
    { icon: <Server size={32} />, title: "Zero-Knowledge Proof", description: "We know nothing about your data. Your passwords are encrypted and decrypted locally on your device." },
    { icon: <Globe size={32} />, title: "Cross-Platform Sync", description: "Securely access your password vault from any device, anywhere in the world, without a central server." }
  ];

  const howItWorksSteps = [
    { step: 1, title: "Create Your Secure Vault", description: "Connect your wallet to generate a unique, decentralized identity and a secure vault tied to it." },
    { step: 2, title: "Add Your Credentials", description: "Easily add, organize, and manage your passwords. All data is encrypted on your device before being stored." },
    { step: 3, title: "Access Anywhere", description: "Use your master password to decrypt and access your credentials on any device, seamlessly and securely." }
  ];

  const testimonials = [
    { quote: "Finally, a password manager I can trust. The decentralized model is a game-changer for privacy-conscious users like me.", name: "Alex Johnson", title: "Cybersecurity Analyst" },
    { quote: "The user interface is so clean and intuitive. It makes top-tier security accessible to everyone, not just tech experts.", name: "Samantha Lee", title: "Product Designer" },
    { quote: "I've migrated my entire team to this platform. Knowing our sensitive data isn't on a central server gives us immense peace of mind.", name: "David Chen", title: "CTO, Innovate Inc." }
  ];

  const faqData = [
    { question: "What makes this different from traditional password managers?", answer: "Unlike traditional managers that store your encrypted data on their servers, we leverage a decentralized network. This means there's no central point of attack for hackers, giving you superior security and control over your data." },
    { question: "What happens if I forget my master password?", answer: "Due to our zero-knowledge architecture, we cannot recover your master password. It is crucial to store it safely. We are exploring secure, decentralized recovery options for future updates." },
    { question: "Is my data truly private?", answer: "Yes. All encryption and decryption happen locally on your device. Your master password never leaves your computer, and we have no access to your stored credentials. Your privacy is mathematically guaranteed." },
    { question: "Which blockchains does this platform support?", answer: "We are launching with support for Ethereum and Polygon, with plans to integrate other major EVM-compatible chains like Avalanche and BNB Chain in the near future." }
  ];

  const navLinks = ["Features", "How It Works", "Testimonials", "FAQs"];

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <div className="logo">
            <ShieldCheck className="logo-icon" size={30} />
            <span className="logo-text">BlockVault</span>
          </div>
          <nav className="nav-desktop">
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}>{link}</a>
            ))}
            <a href="#vault" className="nav-vault-link">Vault</a>
          </nav>
          <div className="header-actions-desktop">
            {/* --- UPDATED: Changed from button to a link --- */}
            <a href="#vault" className="btn btn-primary">Connect Wallet</a>
          </div>
          <div className="menu-mobile-button">
            <button onClick={() => setIsMenuOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)}>
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
          <div className="mobile-menu-header">
            <span>Menu</span>
            <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
          </div>
          <nav className="nav-mobile">
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => setIsMenuOpen(false)}>{link}</a>
            ))}
            <a href="#vault" onClick={() => setIsMenuOpen(false)}>Vault</a>
             {/* --- UPDATED: Changed from button to a link --- */}
            <a href="#vault" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>Connect Wallet</a>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-content">
            <h1>The Future of Password Security.</h1>
            <h2 className="hero-highlight">Decentralized.</h2>
            <p>BlockVault gives you sovereign control over your digital identity. Secure your passwords on the blockchain, free from central points of failure.</p>
            <div className="hero-actions">
               {/* --- UPDATED: Changed from button to a link --- */}
              <a href="#vault" className="btn btn-primary btn-lg">Create Your Vault</a>
              <a href="#how-it-works" className="learn-more-link">
                Learn More <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="section">
          <div className="container">
            <div className="section-header">
              <h2>A New Paradigm for Security</h2>
              <p>Discover the core features that make BlockVault the most secure and private password manager.</p>
            </div>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon-wrapper">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>Get Started in 3 Simple Steps</h2>
              <p>Securing your digital life has never been this easy or transparent.</p>
            </div>
            <div className="how-it-works-container">
              <div className="how-it-works-line"></div>
              <div className="how-it-works-grid">
                {howItWorksSteps.map((step) => (
                  <div key={step.step} className="how-it-works-step">
                    <div className="step-number">{step.step}</div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Trusted by Innovators</h2>
              <p>See what security experts and developers are saying about BlockVault.</p>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card">
                  <p className="quote">"{testimonial.quote}"</p>
                  <div className="author">
                    <p className="author-name">{testimonial.name}</p>
                    <p className="author-title">{testimonial.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faqs" className="section section-alt">
          <div className="container faq-container">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
              <p>Have questions? We have answers.</p>
            </div>
            <div className="faq-list">
              {faqData.map((faq, index) => (
                <FaqItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-grid">
            <div className="footer-about">
              <div className="logo">
                <ShieldCheck className="logo-icon-footer" size={28} />
                <span className="logo-text">BlockVault</span>
              </div>
              <p>The decentralized password manager for the new internet. Your keys, your data, your control.</p>
            </div>
            <div className="footer-links">
              <h3>Product</h3>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#">Security</a></li>
                <li><a href="#">Download</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h3>Company</h3>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} BlockVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

