import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import TopicGrid from "./components/TopicGrid/TopicGrid";
import TopicDetail from "./pages/TopicDetail/TopicDetail";
import { topics } from "./constants/topics";
import "./App.css";

function Home() {
  return (
    <div className="app">
      <Header />
      <TopicGrid topics={topics} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/topic/:slug" element={<TopicDetail />} />
    </Routes>
  );
}

export default App;
