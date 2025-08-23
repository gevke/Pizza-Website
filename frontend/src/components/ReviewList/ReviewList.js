
import React, { useRef } from 'react';
import ReviewCard from '../ReviewCard/ReviewCard';
import styles from './ReviewList.module.css';



const ReviewList = ({ reviews }) => {
  const scrollRef = useRef(null);
  const scrollAmount = 364; // px, should match card width+gap

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <div className={styles.carouselContainer}>
      <button
        className={`${styles.arrowBtn} ${styles.arrowLeft}`}
        onClick={scrollLeft}
        aria-label="Scroll left"
      >
        <svg className={styles.arrowIcon} viewBox="0 0 24 24"><path d="M15.5 19l-7-7 7-7"/></svg>
      </button>
      <div
        ref={scrollRef}
        className={styles.scrollArea}
      >
        {reviews.map((review) => (
          <div key={review._id || review.id} className={styles.cardWrapper}>
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
      <button
        className={`${styles.arrowBtn} ${styles.arrowRight}`}
        onClick={scrollRight}
        aria-label="Scroll right"
      >
        <svg className={styles.arrowIcon} viewBox="0 0 24 24"><path d="M8.5 5l7 7-7 7"/></svg>
      </button>
    </div>
  );
};

export default ReviewList;
