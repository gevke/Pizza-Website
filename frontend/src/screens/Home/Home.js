import React from 'react';
import Reviews from '../../components/Review/Review';

import background from "../../images/Pizza1.png";

import styles from './Home.module.css';

const Home = () => {
  return (
    <div>
      {/* Section 1: Hero */}
      <section
        className={styles.heroSection}
        style={{ backgroundImage: `url(${background})` }}
      >
        <h1 className={styles.heroTitle}>Pizza Lisa</h1>
        <button className={styles.heroButton}>
          Contact Us
        </button>
      </section>
      <section>
        <h3 className={styles.sectionTitle}>Our clients share their experience with us:</h3>
        <Reviews />
      </section>
    </div>
  );
}

export default Home;
