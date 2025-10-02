// CounterComponent.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './counterActions';

function CounterComponent() {
  // Access count from Redux state
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>Redux Counter Example</h2>
      <div style={{ fontSize: '2rem', margin: '1rem' }}>{count}</div>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())} style={{ marginLeft: '1rem' }}>Decrement</button>
    </div>
  );
}

export default CounterComponent;
