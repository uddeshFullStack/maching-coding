import { useState, useEffect, useRef } from "react";
import styles from "./StopWatch.module.css";

function StopWatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setTime((t) => t + 10), 10);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const format = (ms) => {
    const m = Math.floor(ms / 60000).toString().padStart(2, "0");
    const s = Math.floor((ms % 60000) / 1000).toString().padStart(2, "0");
    const cs = Math.floor((ms % 1000) / 10).toString().padStart(2, "0");
    return `${m}:${s}.${cs}`;
  };

  const reset = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.display}>{format(time)}</div>
      <div className={styles.controls}>
        <button
          className={`${styles.btn} ${running ? styles.stop : styles.start}`}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Stop" : "Start"}
        </button>
        <button className={`${styles.btn} ${styles.reset}`} onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default StopWatch;
