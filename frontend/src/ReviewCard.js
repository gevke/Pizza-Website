import React from 'react';

const ReviewCard = ({ review }) => (
  <div style={{ background: '#f9f9f9', color: '#222', padding: 16, borderRadius: 8, margin: '8px 0', minWidth: 300, boxShadow: '0 2px 8px #0001', display: 'flex', flexDirection: 'column' }}>
    <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: 4 }}>
      {review.title}
    </div>
    <div style={{ fontSize: '1rem', marginBottom: 12, color: '#444' }}>
      {review.text}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#888' }}>
      <span>{review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}</span>
      <span>{review.name}</span>
    </div>
  </div>
);

export default ReviewCard;
