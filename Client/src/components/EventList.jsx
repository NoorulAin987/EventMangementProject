import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      const res = await axios.get('http://localhost:3000/events');
      setEvents(res.data);
    };
    fetchEvents();
  }, []);

  const deleteEvent = async (id) => {
    await axios.delete(`http://localhost:3000/events/${id}`);
    setEvents(events.filter(e => e.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Events</h1>
      <Link to="/create" className="text-blue-600">Create Event</Link>
      <ul>
        {events.map(event => (
          <li key={event.id} className="my-2">
            <p>{event.title} - {event.date} - {event.location}</p>
            <button onClick={() => navigate(`/edit/${event.id}`)}>Edit</button>
            <button onClick={() => deleteEvent(event.id)}>Delete</button>
            <button onClick={() => navigate(`/register/${event.id}`)}>Register</button>
            <button onClick={() => navigate(`/participants/${event.id}`)}>Participants</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EventList;