import styles from "./ProgressBar.module.css";
import { useState, useEffect } from "react";
const ProgressBar = () => {
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setProgress(0);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  useEffect(() => {
    if (isRunning) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 1, 100);
        if (next >= 100) {
          setIsRunning(false);
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className={styles.ProgressBar}>
      <p>Progress Bar</p>
      <div className={styles.ProgressBarBar}>
        <div
          className={styles.ProgressBarFill}
          style={{ width: `${progress}%` }}
        />
        <span className={styles.label}>{progress}%</span>
      </div>
      <div className={styles.buttons}>
        <button className={styles.startButton} disabled={progress >= 100} onClick={isRunning ? handlePause : handleStart}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button className={styles.resetButton} onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ProgressBar;
