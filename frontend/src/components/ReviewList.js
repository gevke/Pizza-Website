
import React, { useRef } from 'react';
import ReviewCard from './ReviewCard';

const ARROW_STYLE = {
  background: '#fff',
  border: '1px solid #ddd',
  borderRadius: '50%',
  width: 36,
  height: 36,
  cursor: 'pointer',
  fontSize: '1.5em',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 2,
  boxShadow: '0 2px 8px #0001',
  opacity: 0.85
};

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
    <div style={{ position: 'relative', width: '100%', maxWidth: 1500, margin: 'auto' }}>
      <button style={{ ...ARROW_STYLE, left: 0 }} onClick={scrollLeft} aria-label="Scroll left">&#8592;</button>
      <div
        ref={scrollRef}
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: 24,
          padding: '1em 2.5em',
          scrollBehavior: 'smooth',
          scrollSnapType: 'x mandatory',
          userSelect: 'none',
          WebkitUserSelect: 'none'
        }}
      >
        {reviews.map((review) => (
          <div key={review._id || review.id} style={{ scrollSnapAlign: 'center', flex: '0 0 auto' }}>
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
      <button style={{ ...ARROW_STYLE, right: 0 }} onClick={scrollRight} aria-label="Scroll right">&#8594;</button>
    </div>
  );
};

export default ReviewList;
