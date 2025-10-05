import React, { useRef, useState, useEffect } from 'react';

const CanvasExample = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const drawingContextRef = useRef(null);
  
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      context.lineCap = 'round';
      context.strokeStyle = 'black';
      context.lineWidth = 3;
      drawingContextRef.current = context;
    }
  }, []);
  
  const startDrawing = (e) => {
    const { offsetX, offsetY } = e.nativeEvent;
    drawingContextRef.current.beginPath();
    drawingContextRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };
  
  const draw = (e) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = e.nativeEvent;
    drawingContextRef.current.lineTo(offsetX, offsetY);
    drawingContextRef.current.stroke();
  };
  
  const stopDrawing = () => {
    drawingContextRef.current.closePath();
    setIsDrawing(false);
  };
  
  const clearCanvas = () => {
    drawingContextRef.current.clearRect(
      0, 0, 
      canvasRef.current.width, 
      canvasRef.current.height
    );
  };

  return (
    <section className="example">
      <h2>6. Canvas Drawing</h2>
      <div className="example-content">
        <canvas
          ref={canvasRef}
          width={300}
          height={200}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="drawing-canvas"
        />
        <button onClick={clearCanvas}>Clear Canvas</button>
      </div>
    </section>
  );
};

export default CanvasExample;