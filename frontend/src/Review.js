import React, { useState, useEffect } from 'react';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Fetch reviews from the backend
  useEffect(() => {
    fetch('http://localhost:5000/reviews')
      .then(res => res.json())
      .then(data => setReviews(data));
  }, []);

  // Submit a new review (to be implemented)
  const handleAddReview = (reviewData) => {
    // POST request will go here
  };

  return (
    <div>
      {reviews.length > 0 && (
        <>
          <h2>Reviews</h2>
          <ul>
            {reviews.map((review) => (
              <li key={review._id}>
                <strong>{review.name}</strong>: {review.text}
              </li>
            ))}
          </ul>
        </>
      )}
      <button onClick={() => setShowModal(true)}>Add Review</button>
      {showModal && (
        <div className="modal">
          {/* Review form will go here */}
          <button onClick={() => setShowModal(false)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Reviews;