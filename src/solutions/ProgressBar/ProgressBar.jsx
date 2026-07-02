import { useState, useEffect, useRef } from "react";
import styles from "./ProgressBar.module.css";

const DURATION = 5000;
const TICK = 50;

function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        const next = p + (TICK / DURATION) * 100;
        if (next >= 100) {
          clearInterval(intervalRef.current);
          setRunning(false);
          return 100;
        }
        return next;
      });
    }, TICK);

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setProgress(0);
  };

  const isComplete = progress >= 100;

  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${progress}%` }} />
      </div>
      <p className={styles.label}>
        {Math.round(progress)}%
        {isComplete && " — Complete!"}
      </p>
      <div className={styles.controls}>
        <button
          className={`${styles.btn} ${running ? styles.pause : styles.start}`}
          onClick={() => setRunning((r) => !r)}
          disabled={isComplete}
        >
          {running ? "Pause" : progress > 0 ? "Resume" : "Start"}
        </button>
        <button className={`${styles.btn} ${styles.reset}`} onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default ProgressBar;
