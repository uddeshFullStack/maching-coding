import { useState, useEffect } from "react";
import styles from "./LiveSearch.module.css";

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

const ITEMS = [
  "Apple", "Banana", "Mango", "Orange", "Pineapple",
  "Strawberry", "Grapes", "Watermelon", "Papaya", "Kiwi",
  "Blueberry", "Peach", "Cherry", "Lemon", "Coconut",
];

function LiveSearch() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  const results = ITEMS.filter((item) =>
    item.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search fruits…"
      />
      {debouncedQuery && (
        <p className={styles.hint}>
          {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{debouncedQuery}&quot;
        </p>
      )}
      <ul className={styles.list}>
        {results.map((item) => (
          <li key={item} className={styles.item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LiveSearch;
