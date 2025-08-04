import React from 'react';
import './about.css';
import { FaAward } from 'react-icons/fa';
import { BsBuilding } from 'react-icons/bs';
import { RiFolderChartLine } from 'react-icons/ri';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id='about'>
      <motion.h5
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5 }}
      >
        Get To Know
      </motion.h5>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        About Me
      </motion.h2>

      <div className="container about__container">
        <motion.div
          className="about__content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
        >
          <div className="about__cards">
            <motion.article
              className="about__card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FaAward className='about__icon' />
              <h5>Experience</h5>
              <small>1 year Working</small>
            </motion.article>

            <motion.article
              className="about__card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <BsBuilding className='about__icon' />
              <h5>Internships</h5>
              <small>2+ Completed</small>
            </motion.article>

            <motion.article
              className="about__card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <RiFolderChartLine className='about__icon' />
              <h5>Projects</h5>
              <small>8+ Completed</small>
            </motion.article>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
           I'm Laina Noor, a software developer currently working at Carnation Infotech Pvt Ltd as an SDE. I specialize in Node.js, React.js, and Express.js, actively contributing to projects similar to the Zoho Employee Portal. My expertise lies in building scalable web applications, backend services, and ensuring seamless API integrations.

With hands-on experience in full-stack development, I am adept at designing and implementing efficient solutions that enhance user experience and functionality. My passion for coding and problem-solving drives me to continuously learn and refine my skills in modern web technologies.<br/><br/>

            <b>Let's connect to build innovative solutions together!</b>
          </motion.p>
          <motion.a
            href="#contact"
            className='btn btn-primary'
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            Message Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
