import styles from "./Card.module.css";

function Card({ heading, description, tag, badge }) {
  return (
    <div className={styles.card}>
      {badge && <span className={styles.badge}>{badge}</span>}
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.footer}>
        <span className={styles.tag}>{tag}</span>
        <div className={styles.arrow}>→</div>
      </div>
    </div>
  );
}

export default Card;
