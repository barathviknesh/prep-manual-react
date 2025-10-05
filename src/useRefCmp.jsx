import React from "react";
import "./useRefStyles.css";
import {
  DomManipulation,
  VideoPlayer,
  FormExample,
  PreviousStateExample,
  TimerExample,
  CanvasExample,
  ScrollPositionExample,
  ExpensiveCalculationExample,
  ForwardRefExample,
  DebounceExample
} from './useRefExamples';

const UseRefCmp = () => {

  return (
    <div className="useref-examples">
      <h1>useRef Real-World Examples</h1>
      
      {/* Import all example components */}
      <DomManipulation />
      <VideoPlayer />
      <FormExample />
      <PreviousStateExample />
      <TimerExample />
      <CanvasExample />
      <ScrollPositionExample />
      <ExpensiveCalculationExample />
      <ForwardRefExample />
      <DebounceExample />
    </div>
  );
};

export default UseRefCmp;