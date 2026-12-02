import React, { useState } from "react";
import "./Calendar.css";
import Sidebar from '../../components/layout/Sidebar';


function Calendar({ onNavigate }) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 10, 1));
  const [upcomingEvents, setUpcomingEvents] = useState([
    {
      id: 1,
      title: "CSCE Assignment Due",
      date: "2026-12-03",
      time: "11:59 PM",
    },
    {
      id: 2,
      title: "TimeIT Team Meeting",
      date: "2026-12-05",
      time: "2:00 PM",
    },
    {
      id: 3,
      title: "Project Check-in",
      date: "2026-12-08",
      time: "10:00 AM",
    },
  ]);
  const [showEventForm, setShowEventForm] = useState(false);

const [newEvent, setNewEvent] = useState({
  title: "",
  date: "",
  time: "",
});
const handleAddEvent = (e) => {
  e.preventDefault();

  const event = {
    id: Date.now(),
    title: newEvent.title,
    date: newEvent.date,
    time: newEvent.time,
  };

  setUpcomingEvents((prevEvents) =>
    [...prevEvents, event].sort((a, b) => a.date.localeCompare(b.date))
  );

  setNewEvent({
    title: "",
    date: "",
    time: "",
  });

  setShowEventForm(false);
};
const handleDeleteEvent = (id) => {
  setUpcomingEvents((prevEvents) =>
    prevEvents.filter((event) => event.id !== id)
  );
};
  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric"
  });

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        activePage="Calendar"
        onNavigate={onNavigate}
      />
  
      <main className="dashboard-main">
        <div className="calendar-page">
          <div className="calendar-header">
            <div>
              <h1>Calendar</h1>
              <p>Manage your schedule and upcoming events.</p>
            </div>
          </div>
  
          <div className="calendar-card">
            <div className="calendar-navigation">
              <button onClick={previousMonth}>‹</button>
              <h2>{monthName}</h2>
              <button onClick={nextMonth}>›</button>
            </div>
  
            <div className="calendar-grid">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div className="calendar-day-name" key={day}>
                  {day}
                </div>
              ))}
  
              {days.map((day, index) => (
                <div
                  className={`calendar-date ${
                    day === new Date().getDate() &&
                    month === new Date().getMonth() &&
                    year === new Date().getFullYear()
                      ? "today"
                      : ""
                  }`}
                  key={index}
                >
                  {day || ""}
                </div>
              ))}
            </div>
          </div>
  
          <div className="upcoming-events">
  <div className="upcoming-events-header">
    <h2>Upcoming Events</h2>

    <button
      className="add-event-button"
      onClick={() => setShowEventForm(true)}
    >
      + Add Event
    </button>
  </div>
  {showEventForm && (
  <div className="event-modal-overlay">
    <div className="event-modal">
      <h2>Add New Event</h2>
      <p>Enter the details for your event.</p>

      <form onSubmit={handleAddEvent}>
        <label>Event Name</label>
        <input
          type="text"
          placeholder="Enter event name"
          value={newEvent.title}
          onChange={(e) =>
            setNewEvent({ ...newEvent, title: e.target.value })
          }
          required
        />

        <label>Event Date</label>
        <input
          type="date"
          value={newEvent.date}
          onChange={(e) =>
            setNewEvent({ ...newEvent, date: e.target.value })
          }
          required
        />

        <label>Event Time</label>
        <input
          type="time"
          value={newEvent.time}
          onChange={(e) =>
            setNewEvent({ ...newEvent, time: e.target.value })
          }
          required
        />

        <div className="event-form-buttons">
          <button
            type="button"
            onClick={() => setShowEventForm(false)}
          >
            Cancel
          </button>

          <button type="submit">
            Add Event
          </button>
        </div>
      </form>
    </div>
  </div>
)}

  {upcomingEvents.length === 0 ? (
    <p>No upcoming events scheduled.</p>
  ) : (
    <div className="event-list">
      {upcomingEvents.map((event) => {
        const eventDate = new Date(event.date + "T12:00:00");

        return (
          <div className="event-item" key={event.id}>
            <div className="event-date">
              <span>
                {eventDate.toLocaleString("default", {
                  month: "short",
                })}
              </span>
              <strong>{eventDate.getDate()}</strong>
            </div>

            <div className="event-details">
  <h3>{event.title}</h3>
  <p>{event.time}</p>
</div>

<button
  className="delete-event-button"
  onClick={() => handleDeleteEvent(event.id)}
>
  Delete
</button>
          </div>
        );
      })}
    </div>
  )}
</div> 
        </div>
      </main>
    </div>
  );
                }

export default Calendar;
