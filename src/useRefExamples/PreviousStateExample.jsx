import React, { useState, useRef, useEffect } from 'react';

const PreviousStateExample = () => {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(0);
  
  useEffect(() => {
    // After render, update prevCountRef
    prevCountRef.current = count;
  }, [count]);

  return (
    <section className="example">
      <h2>4. Previous State Tracking</h2>
      <div className="example-content">
        <p>Current count: {count}</p>
        <p>Previous count: {prevCountRef.current}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    </section>
  );
};

export default PreviousStateExample;