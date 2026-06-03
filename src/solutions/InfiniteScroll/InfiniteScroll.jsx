import { useState, useEffect, useRef, useCallback } from "react";
import styles from "./InfiniteScroll.module.css";

const PAGE_SIZE = 8;

function generateItems(page) {
  return Array.from({ length: PAGE_SIZE }, (_, i) => ({
    id: page * PAGE_SIZE + i + 1,
    title: `Post #${page * PAGE_SIZE + i + 1}`,
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  }));
}

function InfiniteScroll() {
  const [items, setItems] = useState(() => generateItems(0));
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);

  const loadMore = useCallback(() => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setItems((prev) => [...prev, ...generateItems(page)]);
      setPage((p) => p + 1);
      setLoading(false);
    }, 800);
  }, [loading, page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { threshold: 1.0 }
    );
    const el = sentinelRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [loadMore]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.card}>
            <span className={styles.num}>#{item.id}</span>
            <div>
              <p className={styles.title}>{item.title}</p>
              <p className={styles.body}>{item.body}</p>
            </div>
          </div>
        ))}
        <div ref={sentinelRef} className={styles.sentinel} />
        {loading && <div className={styles.loader}>Loading more…</div>}
      </div>
    </div>
  );
}

export default InfiniteScroll;
