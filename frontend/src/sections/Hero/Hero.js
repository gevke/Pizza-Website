import React from 'react';
import styles from './Hero.module.css';
import heroImage from '../../images/hero-pizza-oven.jpg';

const Hero = () => (
  <section id="home" className={styles.heroSection} style={{ backgroundImage: `url(${heroImage})` }}>
    <h1 className={styles.heroTitle}>Pizza Lisa</h1>
    <p className={styles.heroSubtitle}>Bringing the finest artisanal pizzas to your special events. Fresh ingredients, traditional recipes, unforgettable taste.</p>
    <button className={styles.heroButton} onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
      Contact Us
    </button>
  </section>
);

export default Hero;
