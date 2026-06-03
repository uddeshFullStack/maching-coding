import Card from "../Card/Card";
import styles from "./TopicGrid.module.css";

function TopicGrid({ topics }) {
  return (
    <main className={styles.main}>
      <p className={styles.sectionLabel}>React Machine Round Questions</p>
      <div className={styles.grid}>
        {topics.map((topic) => (
          <Card
            key={topic.id}
            slug={topic.slug}
            badge={topic.badge}
            heading={topic.heading}
            description={topic.description}
            tag={topic.tag}
          />
        ))}
      </div>
    </main>
  );
}

export default TopicGrid;
