import React, { useState, useRef, useEffect } from 'react';

const DebounceExample = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const debounceTimeoutRef = useRef(null);
  
  useEffect(() => {
    // Clear any existing timeout
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    // Set new timeout
    debounceTimeoutRef.current = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);
    
    // Cleanup on unmount or searchTerm change
    return () => {
      clearTimeout(debounceTimeoutRef.current);
    };
  }, [searchTerm]);

  return (
    <section className="example">
      <h2>10. Search with Debounce</h2>
      <div className="example-content">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Type to search..."
        />
        <p>Search term: {searchTerm}</p>
        <p>Debounced term (after 500ms): {debouncedTerm}</p>
      </div>
    </section>
  );
};

export default DebounceExample;