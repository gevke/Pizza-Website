import React from 'react';
import styles from './ReviewCard.module.css';

const ReviewCard = ({ review }) => {
  // Truncate review text to 100 chars
  const truncatedText = review.text && review.text.length > 100 ? review.text.slice(0, 100) + '…' : review.text;
  return (
    <div className={styles.card}>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={
              i <= (review.rating || 0)
                ? `${styles.star} ${styles.starFilled}`
                : `${styles.star} ${styles.starEmpty}`
            }
          >
            &#9733;
          </span>
        ))}
      </div>
      <div className={styles.title}>
        {review.title}
      </div>
      <div className={styles.text}>
        {truncatedText}
      </div>
      <div className={styles.footer}>
        <span>{review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}</span>
        <span>{review.name}</span>
      </div>
    </div>
  );
};

export default ReviewCard;
