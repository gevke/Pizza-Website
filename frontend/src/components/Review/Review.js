import React, { useState, useEffect } from 'react';
import ReviewList from '../ReviewList/ReviewList';
import ReviewForm from '../RefiewForm/ReviewForm';
import styles from './Review.module.css';

const Reviews = (props) => {
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const API_URL = process.env.REACT_APP_API_URL;

  // Fetch reviews from the backend
  useEffect(() => {
    fetch(`${API_URL}/api/reviews`)
      .then(res => res.json())
      .then(data => setReviews(data));
  }, [API_URL]);

  const handleAddReview = async (e) => {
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
  };

  return (
    <div className={styles.reviewsRoot}>
      {reviews.length > 0 && (
        <>
          <ReviewList reviews={reviews} />
        </>
      )}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3>Add a Review</h3>
            <ReviewForm
              onSubmit={handleAddReview}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          className={styles.addReviewBtn}
          onClick={() => setShowModal(true)}
        >
          Add Review
        </button>
      </div>
    </div>
  );
};

export default Reviews;