import React, { useState, useRef, useEffect } from 'react';

const TimerExample = () => {
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef(null);
  
  const startTimer = () => {
    if (intervalRef.current !== null) return;
    intervalRef.current = setInterval(() => {
      setTimer(t => t + 1);
    }, 1000);
  };
  
  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };
  
  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTimer(0);
  };
  
  // Cleanup for interval
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="example">
      <h2>5. Interval Timer Management</h2>
      <div className="example-content">
        <div className="timer">{timer} seconds</div>
        <div className="button-group">
          <button onClick={startTimer}>Start</button>
          <button onClick={pauseTimer}>Pause</button>
          <button onClick={resetTimer}>Reset</button>
        </div>
      </div>
    </section>
  );
};

export default TimerExample;