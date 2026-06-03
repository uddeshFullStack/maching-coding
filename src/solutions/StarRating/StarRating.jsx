import { useState } from "react";
import styles from "./StarRating.module.css";

function StarRating({ max = 5, readOnly = false }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className={styles.wrapper}>
      <div className={styles.stars}>
        {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
          <span
            key={star}
            className={`${styles.star} ${star <= (hover || rating) ? styles.active : ""}`}
            onClick={() => !readOnly && setRating(star)}
            onMouseEnter={() => !readOnly && setHover(star)}
            onMouseLeave={() => !readOnly && setHover(0)}
          >
            ★
          </span>
        ))}
      </div>
      <p className={styles.label}>
        {rating > 0 ? `You rated: ${rating} / ${max}` : "Click a star to rate"}
      </p>
    </div>
  );
}

export default StarRating;
