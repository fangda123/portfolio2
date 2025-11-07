import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaBriefcase, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const Experience = () => {
  const { t } = useLanguage();
  const experiences = t.experience;
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="title-number">02.</span>
            <span className="title-text">Professional Journey</span>
            <div className="title-line"></div>
          </h2>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`timeline-item ${expandedIndex === index ? 'expanded' : ''}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Timeline Dot */}
              <motion.div 
                className="timeline-dot"
                whileHover={{ scale: 1.5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaBriefcase />
              </motion.div>

              {/* Timeline Content */}
              <motion.div 
                className="timeline-content"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 40px rgba(0, 255, 255, 0.2)"
                }}
                onClick={() => toggleExpand(index)}
              >
                <div className="timeline-header">
                  <div className="timeline-header-left">
                    <h3 className="timeline-position">{exp.position}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                  </div>
                  <div className="timeline-header-right">
                    <span className="timeline-period">{exp.period}</span>
                    {exp.location && (
                      <span className="timeline-location">📍 {exp.location}</span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="timeline-description">
                  <ul>
                    {exp.description.map((desc, descIndex) => (
                      <motion.li
                        key={descIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: descIndex * 0.1 }}
                      >
                        <span className="bullet">▹</span> {desc}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Achievements (Expandable) */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <>
                    <motion.button 
                      className="expand-button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>
                        {expandedIndex === index ? 'Hide Achievements' : 'Show Achievements'}
                      </span>
                      {expandedIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                    </motion.button>

                    <AnimatePresence>
                      {expandedIndex === index && (
                        <motion.div
                          className="timeline-achievements"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <h5 className="achievements-title">🏆 Key Achievements:</h5>
                          <ul>
                            {exp.achievements.map((achievement, achIndex) => (
                              <motion.li
                                key={achIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: achIndex * 0.1 }}
                              >
                                <span className="bullet">✓</span> {achievement}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Education Section */}
        <motion.div 
          className="education-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="education-title">🎓 Education</h3>
          <div className="education-card">
            <h4 className="education-degree">{t.education.degree}</h4>
            <p className="education-university">{t.education.university}</p>
            <p className="education-period">{t.education.period}</p>
          </div>
        </motion.div>

        {/* Languages */}
        <motion.div 
          className="languages-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="languages-title">🌍 Languages</h3>
          <div className="languages-list">
            {t.languages.map((lang, index) => (
              <motion.div
                key={index}
                className="language-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <span className="language-name">{lang.name}</span>
                <span className="language-level">{lang.level}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;


