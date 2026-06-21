import { useState } from "react";

const EventHandlingDemo = () => {
  const [count, setCount] = useState(0);

  const handleButtonClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="event-container">
      <h1>Event Handling Demo</h1>

      <p className="count-text">Count: {count}</p>

      <button className="increase-button" onClick={handleButtonClick}>
        Increase Count
      </button>
    </div>
  );
};

export default EventHandlingDemo;