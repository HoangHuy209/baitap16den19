import { useState } from "react";

const RenderAndCommitDemo = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="demo-container">
      <h1>Render and Commit Demo</h1>

      <p className="count-text">Count: {count}</p>

      <button className="increment-button" onClick={handleClick}>
        Increment
      </button>
    </div>
  );
};

export default RenderAndCommitDemo;