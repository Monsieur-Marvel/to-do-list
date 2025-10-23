import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Calendar.css";

function CustomCalendar({ selectedDate, setSelectedDate, tasks }) {
  const today = new Date();

  // Check if a day has tasks
  const hasTask = (date) => {
    const dateStr = date.toDateString();
    return tasks.some((task) => task.date === dateStr);
  };

  return (
    <div className="calendar-container">
      <Calendar
        onChange={setSelectedDate}
        value={selectedDate}
        tileClassName={({ date, view }) => {
          if (view === "month") {
            if (date.toDateString() === selectedDate.toDateString()) {
              return "selected-day";
            }
            if (date.toDateString() === today.toDateString()) {
              return "today";
            }
            if (hasTask(date)) {
              return "has-task-day";
            }
          }
          return null;
        }}
      />
    </div>
  );
}

export default CustomCalendar;
