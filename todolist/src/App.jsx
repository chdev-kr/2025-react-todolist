import "./App.css";
import CanvasThree from "./components/CanvasThree.jsx";
import Header from "./components/Header";
import Editor from "./components/Editor";
import List from "./components/List";
import TodoItem from "./components/TodoItem.jsx";

import { useState } from "react";

function App() {
  const [isActive, setIsActive] = useState(false);
  return (
    <div className="App">
      <CanvasThree isActive={isActive} />
      <Header isActive={isActive} />
      <Editor />
      <List />
    </div>
  );
}

export default App;
