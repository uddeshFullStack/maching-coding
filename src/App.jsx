import Header from "./components/Header/Header";
import TopicGrid from "./components/TopicGrid/TopicGrid";
import { topics } from "./constants/topics";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <TopicGrid topics={topics} />
    </div>
  );
}

export default App;
