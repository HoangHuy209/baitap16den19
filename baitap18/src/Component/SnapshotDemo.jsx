import { useState } from "react";

const SnapshotDemo = () => {
  const [count, setCount] = useState(0);
  const [snapshot, setSnapshot] = useState(null);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleSnapshot = () => {
    setSnapshot(count);
  };

  const handleRestore = () => {
    if (snapshot !== null) {
      setCount(snapshot);
    }
  };

  return (
    <div className="snapshot-container">
      <h1>State as a Snapshot Demo</h1>

      <p className="count-text">Count: {count}</p>

      <p className="snapshot-text">
        Snapshot: {snapshot !== null ? snapshot : "No snapshot yet"}
      </p>

      <div className="button-group">
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleSnapshot}>Take Snapshot</button>
        <button onClick={handleRestore}>Restore Snapshot</button>
      </div>
    </div>
  );
};

export default SnapshotDemo;