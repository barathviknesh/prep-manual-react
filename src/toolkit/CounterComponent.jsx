// Redux Toolkit CounterComponent Example
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './counterSlice';

function CounterComponent() {
  const value = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>Redux Toolkit Counter Example</h2>
      <div style={{ fontSize: '2rem', margin: '1rem' }}>{value}</div>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())} style={{ marginLeft: '1rem' }}>Decrement</button>
    </div>
  );
}

export default CounterComponent;
