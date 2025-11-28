import React, { useCallback, useState } from 'react';
import EventButton from './Eventbutton.jsx';
import './Eventportal.css';

export default function Eventportal() {
  const [bookings, setBookings] = useState(0);
  const events = ['Concert', 'Conference', 'Workshop'];

  // extra state to demonstrate unrelated re-renders
  const [unrelated, setUnrelated] = useState(0);

  const handleBook = useCallback((eventName) => {
    // This log shows when the callback identity is created/changed
    console.log('handleBook called for:', eventName);
    setBookings((b) => b + 1);
  }, []);

  return (
    <div className="event-portal">
      <h2>Event Portal</h2>
      <p>Total bookings: {bookings}</p>

      <div className="events-row">
        {events.map((ev) => (
          <EventButton key={ev} eventName={ev} onBook={handleBook} />
        ))}
      </div>

      <div className="controls">
        <button onClick={() => setBookings(0)}>Reset bookings</button>{' '}
        <button onClick={() => setUnrelated((u) => u + 1)}>
          Cause unrelated re-render ({unrelated})
        </button>
      </div>
    </div>
  );
}
