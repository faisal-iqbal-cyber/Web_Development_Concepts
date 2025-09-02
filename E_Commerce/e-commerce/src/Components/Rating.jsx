import React from 'react';

function Rating({ value, text, color }) {
  const fullStar = 'fas fa-star';
  const halfStar = 'fas fa-star-half-alt';
  const emptyStar = 'far fa-star';

  const starClass = (i) => {
    if (value >= i) return fullStar;
    else if (value >= i - 0.5) return halfStar;
    else return emptyStar;
  };

  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i}>
          <i style={{ color }} className={starClass(i)}></i>
        </span>
      ))}
      <span className="ms-2">{text && text}</span>
    </div>
  );
}

export default Rating;
