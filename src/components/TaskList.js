import React from "react";
import "./TaskList.css";

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add one above! 🚀</p>
      ) : (
        tasks.map((task, index) => (
          <div key={index} className="task-item">
            <div className="task-left">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(index)}
              />
              <span className={task.completed ? "completed" : ""}>
                {task.text}
              </span>
            </div>
            <button onClick={() => deleteTask(index)}>🗑️</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
