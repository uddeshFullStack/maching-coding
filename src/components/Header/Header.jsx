import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.logoMark}>{"</>"}</span>
        <h1 className={styles.title}>Maching Coding</h1>
        <p className={styles.subtitle}>
          Ace your React machine round — one problem at a time.
        </p>
      </div>
    </header>
  );
}

export default Header;
