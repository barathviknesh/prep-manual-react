import React, { useRef, useState, useEffect } from 'react';

const ScrollPositionExample = () => {
  const scrollContainerRef = useRef(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        setScrollPosition(scrollContainerRef.current.scrollTop);
      }
    };
    
    const currentRef = scrollContainerRef.current;
    if (currentRef) {
      currentRef.addEventListener('scroll', handleScroll);
    }
    
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <section className="example">
      <h2>7. Scroll Position Tracking</h2>
      <div className="example-content">
        <div 
          ref={scrollContainerRef}
          style={{
            height: '150px',
            overflow: 'auto',
            border: '1px solid #ccc',
            padding: '10px'
          }}
        >
          <div style={{ height: '500px' }}>
            <p>Scroll down to see the position change</p>
            <div style={{ position: 'sticky', top: 0, background: '#f0f0f0' }}>
              Scroll position: {scrollPosition}px
            </div>
            {Array.from({ length: 15 }).map((_, i) => (
              <p key={i}>Scroll content line {i + 1}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollPositionExample;