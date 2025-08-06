import React from 'react';
import ReviewCard from './ReviewCard';

const ReviewList = ({ reviews }) => (
  <ul style={{ listStyle: 'none', padding: 0 }}>
    {reviews.map((review) => (
      <li key={review._id}>
        <ReviewCard review={review} />
      </li>
    ))}
  </ul>
);

export default ReviewList;
