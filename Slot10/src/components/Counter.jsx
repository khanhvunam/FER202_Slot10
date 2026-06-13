import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="component">
      <p className="counter-value">{count}</p>
      <button type="button" onClick={() => setCount((current) => current + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Counter;
