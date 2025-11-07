import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaLinkedin, FaEnvelope, FaPhone, FaGlobe, FaLine } from 'react-icons/fa';

const Hero = () => {
  const { t } = useLanguage();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const info = t.personalInfo;

  return (
    <section className="hero-section">
      {/* Animated Background */}
      <div className="hero-background">
        <div className="grid-overlay"></div>
        <motion.div 
          className="gradient-orb orb-1"
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 50 }}
        />
        <motion.div 
          className="gradient-orb orb-2"
          animate={{
            x: -mousePosition.x,
            y: -mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 30 }}
        />
        <motion.div 
          className="gradient-orb orb-3"
          animate={{
            x: mousePosition.y,
            y: mousePosition.x,
          }}
          transition={{ type: "spring", stiffness: 40 }}
        />
      </div>

      {/* Content */}
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <motion.div 
            className="glitch-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="hero-name glitch" data-text={info.name}>
              {info.name}
            </h1>
          </motion.div>
          
          <motion.p 
            className="hero-nickname"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="neon-text">"{info.nickname}"</span>
          </motion.p>

          <motion.h2 
            className="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {info.title}
          </motion.h2>

          <motion.p 
            className="hero-location"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            📍 {info.location}
          </motion.p>

          <motion.div 
            className="hero-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <p>{info.summary}</p>
          </motion.div>

          {/* Contact Links */}
          <motion.div 
            className="hero-contacts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <a href={`mailto:${info.email}`} className="contact-link" title="Email">
              <FaEnvelope />
              <span>{info.email}</span>
            </a>
            <a href={`tel:${info.phone}`} className="contact-link" title="Phone">
              <FaPhone />
              <span>{info.phone}</span>
            </a>
            {info.line && (
              <a href={info.line} target="_blank" rel="noopener noreferrer" className="contact-link" title={info.lineId ? `LINE ID: ${info.lineId}` : "LINE"}>
                <FaLine />
                <span>LINE{info.lineId ? ` (${info.lineId})` : ''}</span>
              </a>
            )}
            <a href={`https://${info.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-link" title="LinkedIn">
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <a href={`https://${info.website}`} target="_blank" rel="noopener noreferrer" className="contact-link" title="Website">
              <FaGlobe />
              <span>{info.website}</span>
            </a>
          </motion.div>

          {/* Key Strengths */}
          <motion.div 
            className="hero-strengths"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <h3 className="section-subtitle">💪 Key Strengths</h3>
            <ul className="strengths-list">
              {info.keyStrengths.map((strength, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 + index * 0.1 }}
                >
                  <span className="bullet">▹</span> {strength}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, repeat: Infinity, duration: 1.5 }}
      >
        <div className="scroll-arrow">↓</div>
      </motion.div>
    </section>
  );
};

export default Hero;


