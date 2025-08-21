import React from 'react';

const CARD_WIDTH = 320;
const CARD_HEIGHT = 200;

const ReviewCard = ({ review }) => {
  // Truncate review text to 100 chars
  const truncatedText = review.text && review.text.length > 100 ? review.text.slice(0, 100) + '…' : review.text;
  return (
    <div
      style={{
        background: '#f9f9f9',
        color: '#222',
        paddingInline: 20,
        borderRadius: 12,
        margin: '8px 0',
        minWidth: CARD_WIDTH,
        maxWidth: CARD_WIDTH,
        minHeight: CARD_HEIGHT,
        maxHeight: CARD_HEIGHT,
        boxShadow: '0 2px 12px #0002',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        overflow: 'hidden',
      }}
    >
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} style={{ color: i <= (review.rating || 0) ? '#ac6c87' : '#ccc', fontSize: '2em', marginInline: 2 }}>&#9733;</span>
        ))}
      </div>
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>
        {review.title}
      </div>
      <div style={{ paddingInline: 4, fontSize: '1rem', marginBottom: 14, color: '#444', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%', height: 60 }}>
        {truncatedText}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#888', width: '100%' }}>
        <span>{review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}</span>
        <span>{review.name}</span>
      </div>
    </div>
  );
};

export default ReviewCard;
