import React from 'react';
import styles from './Reviews.module.css';
import ReviewsComponent from '../../components/Review/Review';

const Reviews = () => (
  <section id="reviews">
    <h3 className={styles.sectionTitle}>Our clients share their experience with us:</h3>
    <ReviewsComponent />
  </section>
);

export default Reviews;
