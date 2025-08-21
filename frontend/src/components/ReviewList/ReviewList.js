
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
        &#8592;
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
        &#8594;
      </button>
    </div>
  );
};

export default ReviewList;
