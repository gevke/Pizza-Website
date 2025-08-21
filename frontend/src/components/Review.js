import React, { useState, useEffect } from 'react';
import ReviewList from './ReviewList';
import ReviewForm from './ReviewForm';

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
    <div style={{ padding: '2em' }}>
      {reviews.length > 0 && (
        <>
          <ReviewList reviews={reviews} />
        </>
      )}
      {showModal && (
        <div className="modal" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: 24, borderRadius: 8, minWidth: 320, position: 'relative' }}>
            <h3>Add a Review</h3>
            <ReviewForm
              onSubmit={handleAddReview}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2em' }}>
        <button
          style={{
            padding: "1em 2em",
            fontSize: "1.2em",
            borderRadius: "8px",
            border: "none",
            background: "#ff5722",
            color: "white",
            cursor: "pointer",
          }}
          onClick={() => setShowModal(true)}
        >
          Add Review
        </button>
      </div>
    </div>
  );
};

export default Reviews;