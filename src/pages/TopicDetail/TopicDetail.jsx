import { useParams, Link, Navigate } from "react-router-dom";
import { topics } from "../../constants/topics";
import StarRating from "../../solutions/StarRating/StarRating";
import StopWatch from "../../solutions/StopWatch/StopWatch";
import LiveSearch from "../../solutions/LiveSearch/LiveSearch";
import InfiniteScroll from "../../solutions/InfiniteScroll/InfiniteScroll";
import ProgressBar from "../../solutions/ProgressBar/ProgressBar";
import styles from "./TopicDetail.module.css";

const solutionMap = {
  "star-rating": StarRating,
  "stop-watch": StopWatch,
  "live-search": LiveSearch,
  "infinite-scroll": InfiniteScroll,
  "progress-bar": ProgressBar,
};

function TopicDetail() {
  const { slug } = useParams();
  const topic = topics.find((t) => t.slug === slug);

  if (!topic) return <Navigate to="/" replace />;

  const Solution = solutionMap[slug];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/" className={styles.back}>
          ← Back to all questions
        </Link>

        <div className={styles.meta}>
          <span className={styles.badge}>{topic.badge}</span>
          <span className={styles.tag}>{topic.tag}</span>
        </div>

        <h1 className={styles.heading}>{topic.heading}</h1>
        <p className={styles.description}>{topic.description}</p>

        {Solution && (
          <div className={styles.demoSection}>
            <div className={styles.demoHeader}>
              <span className={styles.demoLabel}>Live Demo</span>
              <span className={styles.demoDot} />
            </div>
            <div className={styles.demoBox}>
              <Solution />
            </div>
          </div>
        )}

        {!Solution && (
          <div className={styles.comingSoon}>Solution coming soon</div>
        )}
      </div>
    </div>
  );
}

export default TopicDetail;
