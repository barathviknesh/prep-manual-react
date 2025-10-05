import React, { forwardRef, useRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} className="custom-input" />;
});

const ForwardRefExample = () => {
  const inputRef = useRef(null);
  
  return (
    <section className="example">
      <h2>9. Custom Component with forwardRef</h2>
      <div className="example-content">
        <CustomInput 
          ref={inputRef} 
          placeholder="This uses forwardRef" 
        />
        <button onClick={() => inputRef.current.focus()}>
          Focus Custom Input
        </button>
      </div>
    </section>
  );
};

export default ForwardRefExample;