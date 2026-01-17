import React, { useState } from 'react';

const StarRating = ({ rating, onRate, readOnly = false }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="d-flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: '28px',
            cursor: !readOnly ? 'pointer' : 'default',
            opacity: (hover || rating) >= star ? 1 : 0.6,
            color: (hover || rating) >= star ? '#FFD700' : '#58a6ff',
            transition: 'all 0.2s',
            textShadow: (hover || rating) >= star ? '0 0 8px rgba(255, 215, 0, 0.4)' : 'none'
          }}
          onMouseEnter={() => !readOnly && setHover(star)}
          onMouseLeave={() => !readOnly && setHover(0)}
          onClick={() => !readOnly && onRate(star)}
        >
          {(hover || rating) >= star ? '⭐' : '☆'}
        </span>
      ))}
    </div>
  );
};

export default StarRating;