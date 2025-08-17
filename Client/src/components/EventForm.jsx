import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const EventForm = ({ editMode = false }) => {
  const [event, setEvent] = useState({ title: '', date: '', location: '' });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (editMode) {
      axios.get(`http://localhost:3000/events`).then(res => {
        const found = res.data.find(e => e.id === parseInt(id));
        if (found) setEvent(found);
      });
    }
  }, [editMode, id]);

  const handleChange = (e) => setEvent({ ...event, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await axios.put(`http://localhost:3000/events/${id}`, event);
    } else {
      await axios.post('http://localhost:3000/events', event);
    }
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="title" placeholder="Title" value={event.title} onChange={handleChange} required />
      <input name="date" type="date" value={event.date} onChange={handleChange} required />
      <input name="location" placeholder="Location" value={event.location} onChange={handleChange} required />
      <button type="submit">{editMode ? 'Update' : 'Create'} Event</button>
    </form>
  );
};

export default EventForm;