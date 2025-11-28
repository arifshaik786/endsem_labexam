import React from 'react';
import './Eventbutton.css';

const EventButton = React.memo(function EventButton({ eventName, onBook }) {
  console.log('EventButton render:', eventName);

  const handleClick = () => {
    const confirmed = window.confirm(`Do you want to book ${eventName}?`);
    if (confirmed) {
      onBook(eventName);
    }
  };

  return (
    <button className="event-button" onClick={handleClick}>
      Book {eventName}
    </button>
  );
});

export default EventButton;
