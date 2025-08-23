import React from 'react';
import Reviews from '../../components/Review/Review';
import NavBar from '../../components/NavBar/NavBar';
import heroImage from "../../images/hero-pizza.jpg";
import styles from './Home.module.css';

const Home = () => {
  return (
    <div>
      {/* Section 1: Hero */}
      <section id="home" className={styles.heroSection} style={{ backgroundImage: `url(${heroImage})` }}>
        <NavBar />
        <h1 className={styles.heroTitle}>Pizza Lisa</h1>
        <p className={styles.heroSubtitle}>Bringing the finest artisanal pizzas to your special events. Fresh ingredients, traditional recipes, unforgettable taste.</p>
        <button className={styles.heroButton} onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
          Contact Us
        </button>
      </section>

      {/* Section 2: Reviews */}
      <section id="reviews">
        <h3 className={styles.sectionTitle}>Our clients share their experience with us:</h3>
        <Reviews />
      </section>

      {/* Section 3: Menu */}
      <section id="menu">
        <h3 className={styles.sectionTitle}>Menu</h3>
        {/* TODO: Menu content goes here */}
      </section>

      {/* Section 4: Contact */}
      <section id="contact">
        <h3 className={styles.sectionTitle}>Contact</h3>
        {/* TODO: Contact form or info goes here */}
      </section>
    </div>
  );
}

export default Home;
