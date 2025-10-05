import React, { useRef } from 'react';

const ExpensiveCalculationExample = () => {
  const expensiveValueRef = useRef(null);
  
  const getExpensiveValue = (num) => {
    if (expensiveValueRef.current?.input === num) {
      console.log('Returning cached result');
      return expensiveValueRef.current.result;
    }
    
    console.log('Calculating new result');
    // Simulate expensive calculation
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += num;
    }
    
    // Cache the result
    expensiveValueRef.current = {
      input: num,
      result: result
    };
    
    return result;
  };

  return (
    <section className="example">
      <h2>8. Expensive Calculation Caching</h2>
      <div className="example-content">
        <p>Result: {getExpensiveValue(5)}</p>
        <button onClick={() => getExpensiveValue(5)}>
          Recalculate Same Value (Cached)
        </button>
        <button onClick={() => getExpensiveValue(10)}>
          Calculate Different Value
        </button>
      </div>
    </section>
  );
};

export default ExpensiveCalculationExample;