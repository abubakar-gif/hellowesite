import React from "react";

function RattingStars({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i}>
        {i <= rating ? (
          <i className="ri-star-fill"></i>
        ) : (
          <i className="ri-star-line"></i>
        )}{" "}
      </span>
    );
  }
  return <div className="product__rating">{stars}</div>;
}

export default RattingStars;
