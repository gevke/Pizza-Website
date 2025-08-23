import React, { useEffect, useState, useRef } from 'react';
import ReviewList from '../../components/ReviewList/ReviewList';
import ReviewForm from '../../components/RefiewForm/ReviewForm';
import styles from './Reviews.module.css';

const API_URL = process.env.REACT_APP_API_URL;

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(`${API_URL}/api/reviews`)
      .then(res => res.json())
      .then(data => setReviews(data));
  }, []);

  // Calculate average rating
  const average = reviews.length ? (reviews.reduce((a, r) => a + (r.rating || 0), 0) / reviews.length).toFixed(2) : '0.00';

  // Scroll controls
  const scrollAmount = 400;
  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.headerBlock}>
        <h2 className={styles.sectionTitle}>What Our Clients <span className={styles.heroText}>Say</span></h2>
        <div className={styles.subtitle}>Don't just take our word for it – hear from real customers!</div>
      </div>

      <div className={styles.carouselContainer}>
        <ReviewList
          reviews={reviews}
          scrollRef={scrollRef}
          scrollLeft={scrollLeft}
          scrollRight={scrollRight}
          cardWrapperClass={styles.cardWrapper}
          cardClass={styles.card}
          starsClass={styles.stars}
          starFilledClass={styles.starFilled}
          starEmptyClass={styles.starEmpty}
          reviewTitleClass={styles.reviewTitle}
          reviewTextClass={styles.reviewText}
          cardFooterClass={styles.cardFooter}
          reviewerNameClass={styles.reviewerName}
          reviewDateClass={styles.reviewDate}
          arrowBtnClass={styles.arrowBtn}
        />
      </div>
      <div className={styles.avgBlock}>
        <div className={styles.avgStars}>
          {[1, 2, 3, 4, 5].map(i => (
            <span key={i} className={i <= Math.round(average) ? styles.starFilled : styles.starEmpty}>★</span>
          ))}
        </div>
        <span className={styles.avgScoreText}>{average} / 5</span>
        <span className={styles.reviewCount}>{reviews.length} reviews</span>
      </div>
      {showModal && (
        <div
          className={styles.modalOverlay}
          onClick={e => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className={styles.modalContent}>
            <h3>Add a Review</h3>
            <ReviewForm
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target;
                const reviewData = {
                  name: form.name.value,
                  rating: Number(form.rating.value),
                  title: form.title.value,
                  text: form.text.value,
                };
                try {
                  const res = await fetch(`${API_URL}/api/reviews`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(reviewData),
                  });
                  if (res.ok) {
                    const newReview = await res.json();
                    setReviews((prev) => [...prev, newReview]);
                    setShowModal(false);
                  } else {
                    alert('Failed to add review.');
                  }
                } catch (err) {
                  alert('Error submitting review.');
                }
              }}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
      <div className={styles.addReviewBtnWrapper}>
        <button
          className={styles.addReviewBtn}
          onClick={() => setShowModal(true)}
        >
          Add Review
        </button>
      </div>
    </section>
  );
};

export default Reviews;
