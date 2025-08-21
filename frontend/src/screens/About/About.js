import React from 'react';

import styles from './About.module.css';

const About = () => (
  <div className={styles.aboutSection}>
    <h1 className={styles.aboutTitle}>About Us</h1>
    <p className={styles.aboutText}>Welcome to Pizza Lisa! We are passionate about serving the best pizza for your events and celebrations. Our team brings years of experience and a love for great food to every catering experience.</p>
  </div>
);

export default About;
