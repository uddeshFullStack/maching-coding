export const topics = [
  {
    id: 1,
    slug: "star-rating",
    badge: "UI Component",
    heading: "Build a Star Rating Component",
    description:
      "Create a reusable star rating widget where users can hover to preview and click to set a rating. Manage hover and selected state using useState, and handle edge cases like read-only mode.",
    tag: "useState · Event Handling",
    hasSolution: true,
  },
  {
    id: 2,
    slug: "infinite-scroll",
    badge: "Infinite Scroll",
    heading: "Implement Infinite Scroll",
    description:
      "Fetch and render paginated data as the user scrolls to the bottom of the page. Use IntersectionObserver with a ref attached to a sentinel element and append new data to state on each page load.",
    tag: "useEffect · Intersection Observer",
    hasSolution: true,
  },
  {
    id: 3,
    slug: "live-search",
    badge: "Search & Filter",
    heading: "Live Search with Debounce",
    description:
      "Build a search input that filters a list in real time. Implement a debounce hook to delay API calls and avoid flooding the network on every keystroke.",
    tag: "Custom Hook · Debounce",
    hasSolution: true,
  },
  {
    id: 4,
    slug: "stop-watch",
    badge: "Stop Watch",
    heading: "Build a Stop Watch",
    description:
      "Create a stop watch that starts when the user clicks a button and stops when the user clicks the same button again. Use useState to manage the state of the stop watch and use useEffect to start and stop the stop watch.",
    tag: "useState · useEffect",
  },
  {
    id: 5,
    slug: "progress-bar",
    badge: "UI Component",
    heading: "Build a Progress Bar",
    description:
      "Create an animated progress bar that fills from 0% to 100%. Support start, pause/resume, and reset controls using useState, useEffect, and setInterval.",
    tag: "useState · useEffect",
    hasSolution: true,
  },
  // {
  //   id: 5,
  //   badge: "Forms",
  //   heading: "Multi-Step Form with Validation",
  //   description:
  //     "Build a wizard-style form split across multiple steps. Validate each step before advancing, preserve state across steps with a shared reducer, and show a summary on the final screen.",
  //   tag: "Form Validation · useReducer",
  // },
  // {
  //   id: 6,
  //   badge: "Data Fetching",
  //   heading: "useFetch — Custom Data Fetching Hook",
  //   description:
  //     "Abstract fetch logic into a reusable useFetch hook that returns loading, error, and data states. Support abort controllers to cancel in-flight requests when the component unmounts.",
  //   tag: "Custom Hook · AbortController",
  // },
  // {
  //   id: 7,
  //   badge: "Virtualisation",
  //   heading: "Virtual List / Windowing",
  //   description:
  //     "Render a list of 10,000 items without freezing the browser. Implement a basic windowing technique that only mounts visible rows by calculating scroll position and item height.",
  //   tag: "Performance · DOM Optimisation",
  // },
  // {
  //   id: 8,
  //   badge: "Drag & Drop",
  //   heading: "Kanban Board with Drag and Drop",
  //   description:
  //     "Build a Trello-style board with columns and draggable cards. Use the HTML5 Drag and Drop API (or Pointer Events) to move cards between columns and reorder them within a column.",
  //   tag: "DnD API · useState",
  // },
  // {
  //   id: 9,
  //   badge: "Context API",
  //   heading: "Global Theme Switcher (Light / Dark)",
  //   description:
  //     "Implement a light/dark mode toggle that persists across the app. Create a ThemeContext with a provider, consume it in deeply nested components, and sync the preference to localStorage.",
  //   tag: "Context · useContext",
  // },
  // {
  //   id: 10,
  //   badge: "Optimisation",
  //   heading: "Memoisation — useMemo & useCallback",
  //   description:
  //     "Optimise a parent component that passes expensive computations and callbacks to child components. Identify unnecessary re-renders using React DevTools and fix them with useMemo, useCallback, and React.memo.",
  //   tag: "useMemo · React.memo",
  // },
  // {
  //   id: 11,
  //   badge: "Accessibility",
  //   heading: "Accessible Modal / Dialog",
  //   description:
  //     "Build a modal that traps keyboard focus inside, closes on Escape key, restores focus to the trigger on close, and uses correct ARIA attributes (role, aria-modal, aria-labelledby).",
  //   tag: "a11y · useRef · Portal",
  // },
  // {
  //   id: 12,
  //   badge: "Routing",
  //   heading: "Protected Routes with React Router",
  //   description:
  //     "Implement an authentication guard using React Router v6. Create a PrivateRoute wrapper that checks auth state from context and redirects unauthenticated users to a login page.",
  //   tag: "React Router · Context",
  // },
];
