import React, { useState } from "react";
import "./AddTaskForm.css";

function AddTaskForm({ addTask }) {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      addTask(taskText); // ✅ send only the text
      setTaskText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter a new task..."
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddTaskForm;
