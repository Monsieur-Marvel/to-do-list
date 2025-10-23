import React, { useState } from "react";
import Navbar from "./components/Navbar";
import CustomCalendar from "./components/Calendar";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const addTask = (task) => {
    const newTask = {
      date: selectedDate.toDateString(),
      text: task,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const filteredTasks = tasks.filter(
    (task) => task.date === selectedDate.toDateString()
  );

  return (
    <div>
      <Navbar />
      <div className="main-container">
        <CustomCalendar
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          tasks={tasks}
        />
        <div className="task-section">
          <AddTaskForm addTask={addTask} />
          <TaskList
            tasks={filteredTasks}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
