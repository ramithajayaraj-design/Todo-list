import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  // Add or Update Task
  const handleSubmit = () => {
    if (input === "") return;

    if (editIndex === -1) {
      // Add
      setTasks([...tasks, input]);
    } else {
      // Update
      let newTasks = [...tasks];
      newTasks[editIndex] = input;
      setTasks(newTasks);
      setEditIndex(-1);
    }

    setInput("");
  };

  // Edit Task
  const handleEdit = (index) => {
    setInput(tasks[index]);
    setEditIndex(index);
  };

  // Delete Task
  const handleDelete = (index) => {
    let newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px gray",
        textAlign: "center",
      }}
    >
      <h1>📝 Todo List</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "8px",
          width: "200px",
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          marginLeft: "10px",
          padding: "8px",
        }}
      >
        {editIndex === -1 ? "Add" : "Update"}
      </button>

      <hr />

      {tasks.map((task, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            margin: "10px 0",
            padding: "8px",
            border: "1px solid lightgray",
            borderRadius: "5px",
          }}
        >
          <span>
            {index + 1}. {task}
          </span>

          <div>
            <button onClick={() => handleEdit(index)}>
              Edit
            </button>

            <button
              onClick={() => handleDelete(index)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
