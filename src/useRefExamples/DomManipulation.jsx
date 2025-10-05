import React, { useRef, useEffect } from 'react';

const DomManipulationExample = () => {
  // Using refs for uncontrolled components (no state needed)
  const inputRef = useRef(null);
  const uncontrolledInputRef = useRef(null);
  
  useEffect(() => {
    // Auto-focus the input on mount
    inputRef.current.focus();
  }, []);

  // Set value directly with refs (uncontrolled component approach)
  const setValueDirectly = (value) => {
    if (uncontrolledInputRef.current) {
      uncontrolledInputRef.current.value = value;
    }
  };

  return (
    <section className="example">
      <h2>1. Basic DOM Manipulation with useRef</h2>
      <div className="example-content">
        <h3>Controlled vs Uncontrolled Examples</h3>
        
        {/* Example 1: Normal ref usage for DOM access */}
        <div className="input-group">
          <label>Standard DOM manipulation:</label>
          <input 
            ref={inputRef} 
            defaultValue="Focus on load" 
            placeholder="This input auto-focuses"
          />
          <div className="button-group">
            <button onClick={() => inputRef.current.focus()}>Focus Input</button>
            <button onClick={() => inputRef.current.select()}>Select Text</button>
            <button onClick={() => inputRef.current.blur()}>Remove Focus</button>
          </div>
        </div>
        
        {/* Example 2: Using ref to set value directly (uncontrolled) */}
        <div className="input-group" style={{ marginTop: '20px' }}>
          <label>Uncontrolled input (set value with ref):</label>
          <input 
            ref={uncontrolledInputRef}
            defaultValue="Edit me directly with ref" 
            placeholder="This is an uncontrolled input"
          />
          <div className="button-group">
            <button onClick={() => setValueDirectly('Hello from ref!')}>Set "Hello from ref!"</button>
            <button onClick={() => setValueDirectly('Interview question!')}>Set "Interview question!"</button>
            <button onClick={() => setValueDirectly('')}>Clear input</button>
          </div>
          <p className="note">
            <strong>Note:</strong> This demonstrates setting values directly with useRef without state or onChange. 
            The component doesn't "know" about these changes, making it "uncontrolled."
          </p>
        </div>
      </div>
    </section>
  );
};

export default DomManipulationExample;