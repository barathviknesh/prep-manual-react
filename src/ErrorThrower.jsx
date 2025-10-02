import React from 'react';

function ErrorThrower() {
  // Add a button that when clicked will throw an error
  const [shouldThrow, setShouldThrow] = React.useState(false);
  
  if (shouldThrow) {
    throw new Error('This is a test error from ErrorThrower component!');
  }
  
  return (
    <div>
      <h2>Error Testing Page</h2>
      <p>Click the button below to simulate an error:</p>
      <button onClick={() => setShouldThrow(true)}>
        Throw Error
      </button>
    </div>
  );
}

export default ErrorThrower;
