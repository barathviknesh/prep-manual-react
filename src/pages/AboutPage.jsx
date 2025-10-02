import React, { useEffect, useState } from 'react';

function AboutPage() {
  useEffect(() => {
    console.log('AboutPage component has been loaded!');
    
    // SLICE EXAMPLES
    const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
    console.log('Original array:', fruits);
    
    // Basic slice - get elements from index 1 to 3 (exclusive)
    const sliced1 = fruits.slice(1, 3);
    console.log('fruits.slice(1, 3):', sliced1); // ['Banana', 'Cherry']
    
    // Slice from index to end
    const sliced2 = fruits.slice(2);
    console.log('fruits.slice(2):', sliced2); // ['Cherry', 'Date', 'Elderberry']
    
    // Slice with negative indices
    const sliced3 = fruits.slice(-3, -1);
    console.log('fruits.slice(-3, -1):', sliced3); // ['Cherry', 'Date']
    
    // Original array remains unchanged
    console.log('Original array after slice:', fruits);
    
    // SPLICE EXAMPLES
    const numbers = [10, 20, 30, 40, 50];
    console.log('Original numbers array:', numbers);
    
    // Remove elements with splice
    const removed1 = numbers.splice(1, 2);
    console.log('Removed elements:', removed1); // [20, 30]
    console.log('Array after removal:', numbers); // [10, 40, 50]
    
    // Add elements with splice
    const removed2 = numbers.splice(1, 0, 25, 35);
    console.log('Removed elements (none):', removed2); // []
    console.log('Array after insertion:', numbers); // [10, 25, 35, 40, 50]
    
    // Replace elements with splice
    const removed3 = numbers.splice(2, 2, 60, 70);
    console.log('Removed elements:', removed3); // [35, 40]
    console.log('Array after replacement:', numbers); // [10, 25, 60, 70, 50]
  }, []);
  
  return (
    <div>
      <h2>About Us</h2>
      <p>This is the about page content.</p>
      <p>Notice how the header, navigation, and footer stay the same, but this content changes.</p>
      
      <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h3>slice() vs splice() Comparison</h3>
        <table border="1" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ padding: '8px' }}>Feature</th>
              <th style={{ padding: '8px' }}>slice()</th>
              <th style={{ padding: '8px' }}>splice()</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px' }}>Mutates original array</td>
              <td style={{ padding: '8px' }}>No</td>
              <td style={{ padding: '8px' }}>Yes</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Return value</td>
              <td style={{ padding: '8px' }}>New array with extracted elements</td>
              <td style={{ padding: '8px' }}>Array containing removed elements</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Can add elements</td>
              <td style={{ padding: '8px' }}>No</td>
              <td style={{ padding: '8px' }}>Yes</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Syntax</td>
              <td style={{ padding: '8px' }}>slice(start, end)</td>
              <td style={{ padding: '8px' }}>splice(start, deleteCount, ...items)</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Common use case</td>
              <td style={{ padding: '8px' }}>Copying portions of arrays</td>
              <td style={{ padding: '8px' }}>Adding, removing, or replacing elements</td>
            </tr>
          </tbody>
        </table>
        
        <div style={{ marginTop: '15px' }}>
          <p><strong>Check the console to see examples in action!</strong></p>
          <p>Remember: <em>slice is for copying, splice is for changing</em></p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
