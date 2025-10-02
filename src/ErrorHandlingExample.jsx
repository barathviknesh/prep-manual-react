import React from 'react';

/**
 * Error Boundaries in React
 * 
 * Error Boundaries are React components that catch JavaScript errors anywhere in their
 * child component tree, log those errors, and display a fallback UI instead of the
 * component tree that crashed.
 */

// 1. Creating an Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  // This lifecycle method is invoked after an error is thrown by a descendant component
  static getDerivedStateFromError(error) {
    // Update state to display the fallback UI
    return { hasError: true };
  }

  // This lifecycle method is used to log error information
  componentDidCatch(error, errorInfo) {
    // You can log the error to an error reporting service like Sentry
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
    this.setState({ error, errorInfo });
    
    // Example of how you would report to a service like Sentry
    // logErrorToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="error-container">
          <h2>Something went wrong!</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            <summary>Error Details</summary>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
          {this.props.fallback || (
            <button 
              onClick={() => this.setState({ hasError: false })}
              className="reset-button"
            >
              Try again
            </button>
          )}
        </div>
      );
    }

    // If there's no error, render children normally
    return this.props.children;
  }
}

// 2. Component that will throw an error (Functional component version)
function BuggyCounter() {
  const [counter, setCounter] = React.useState(0);
  
  const handleClick = () => {
    setCounter(prevCounter => prevCounter + 1);
  };
  
  if (counter === 5) {
    // When counter reaches 5, we throw an error
    throw new Error('I crashed when counter hit 5!');
  }
  
  return (
    <div>
      <h3>{counter}</h3>
      <button onClick={handleClick}>Increment Counter</button>
      <p>When counter hits 5, this component will crash</p>
    </div>
  );
}

// 3. Custom Fallback Component
const CustomFallback = ({ error, resetError }) => (
  <div className="custom-fallback">
    <h2>Custom Error Fallback UI</h2>
    <p>We encountered an error: {error?.message || 'Unknown error'}</p>
    <button onClick={resetError}>Retry</button>
  </div>
);

// 4. How to use Error Boundaries in your app
export function ErrorBoundaryExample() {
  const [key, setKey] = React.useState(0);
  
  const resetError = () => {
    // Reset the key to force a re-render of the component
    setKey(prevKey => prevKey + 1);
  };
  
  return (
    <div>
      <h1>React Error Boundaries Example</h1>
      
      {/* Basic Error Boundary */}
      <div className="example-section">
        <h2>Basic Error Boundary</h2>
        <ErrorBoundary>
          <BuggyCounter />
        </ErrorBoundary>
      </div>
      
      {/* Error Boundary with Custom Fallback */}
      <div className="example-section">
        <h2>Error Boundary with Custom Fallback</h2>
        <ErrorBoundary 
          key={key}
          fallback={<CustomFallback error={new Error('Counter reached 5')} resetError={resetError} />}
        >
          <BuggyCounter />
        </ErrorBoundary>
      </div>
      
      {/* Multiple Components in One Error Boundary */}
      <div className="example-section">
        <h2>Multiple Components in One Error Boundary</h2>
        <ErrorBoundary>
          <p>This component will continue working if the counter crashes</p>
          <BuggyCounter />
          <p>This text won't be visible after the error</p>
        </ErrorBoundary>
      </div>
      
      {/* Component-Level Error Boundaries */}
      <div className="example-section">
        <h2>Component-Level Error Boundaries</h2>
        <div className="multi-component">
          <ErrorBoundary>
            <BuggyCounter />
          </ErrorBoundary>
          
          <ErrorBoundary>
            <BuggyCounter />
          </ErrorBoundary>
        </div>
        <p>Each counter has its own Error Boundary, so they fail independently</p>
      </div>
    </div>
  );
}

// 5. Error reporting with an error logging service
function logErrorToService(error, info) {
  // In a real app, you'd send this to a service like Sentry, LogRocket, etc.
  console.log('Sending error to logging service:', {
    error: error.toString(),
    componentStack: info.componentStack,
    timestamp: new Date().toISOString(),
    // You might also include user info, app version, etc.
  });
}

export { ErrorBoundary, BuggyCounter, CustomFallback };
