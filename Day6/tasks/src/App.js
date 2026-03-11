import logo from './logo.svg';
import './App.css';

/*function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter: {count}</h2>
    </div>
  );
}

export default Counter;*/

/*import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;*/

/*import React, { useState } from "react";

function Username() {
  const [name, setName] = useState("Guest");

  return (
    <div>
      <h2>Name: {name}</h2>
      <button onClick={() => setName("Susan")}>
        Change Name
      </button>
    </div>
  );
}

export default Username;*/

/*import React, { useState } from "react";

function User() {
  const [name, setName] = useState("Susan");
  const [age, setAge] = useState(25);

  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
    </div>
  );
}

export default User;*/

/*import React, { useState } from "react";

function Toggle() {
  const [isOn, setIsOn] = useState(true);

  return (
    <div>
      <h2>{isOn ? "ON" : "OFF"}</h2>
      <button onClick={() => setIsOn(!isOn)}>
        Toggle
      </button>
    </div>
  );
}

export default Toggle;*/

/*import React, { useState } from "react";

function InputExample() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
      />

      <h3>You typed: {text}</h3>
    </div>
  );
}

export default InputExample;*/
/*import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;*/

/*import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState(["Study", "Practice React"]);

  return (
    <div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;*/

/*import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState(["Study"]);

  const addTask = () => {
    setTasks([...tasks, "New Task"]);
  };

  return (
    <div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default TaskList;*/


import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  return (
    <div>
      {tasks.length === 0 ? (
        <p>List is empty</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;