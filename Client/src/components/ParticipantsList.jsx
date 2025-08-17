import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ParticipantsList = () => {
  const [participants, setParticipants] = useState([]);
  const { eventId } = useParams();

  useEffect(() => {
    const fetchParticipants = async () => {
      const res = await axios.get(`http://localhost:3000/participants/${eventId}`);
      setParticipants(res.data);
    };
    fetchParticipants();
  }, [eventId]);

  return (
    <div>
      <h1 className="text-xl font-semibold">Participants</h1>
      <ul>
        {participants.map(p => (
          <li key={p.id}>{p.name} - {p.email}</li>
        ))}
      </ul>
    </div>
  );
};

export default ParticipantsList;