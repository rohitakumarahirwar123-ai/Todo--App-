import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import DayTodo from "./Components/DayTodo";
function App() {
  return (
    <div className="m-4">
      <h1 className="text-center text-sky-800 text-2xl font-mono">
        {" "}
        Todo-App{" "}
      </h1>
      <DayTodo />
    </div>
  );
}

export default App;
