import logo from './logo.svg';
import './App.css';

import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Add Task
  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  // Remove Last Task
  const removeLastTask = () => {
    setTasks(tasks.slice(0, -1));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Task List</h2>

      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={addTask}>Add Task</button>
      <button onClick={removeLastTask} style={{ marginLeft: "10px" }}>
        Remove Last Task
      </button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
