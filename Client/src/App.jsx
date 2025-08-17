// App.jsx
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventList from './components/EventList';
import EventForm from './components/EventForm';
import RegisterForm from './components/RegisterForm';
import ParticipantsList from './components/ParticipantsList';

const App = () => (
  <Router>
    <div className="p-4">
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/create" element={<EventForm />} />
        <Route path="/edit/:id" element={<EventForm editMode />} />
        <Route path="/register/:eventId" element={<RegisterForm />} />
        <Route path="/participants/:eventId" element={<ParticipantsList />} />
      </Routes>
    </div>
  </Router>
);

export default App;