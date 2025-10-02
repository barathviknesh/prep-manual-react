import React from 'react';
import { Link, useRouteError } from 'react-router-dom';

// Error boundary component for React Router
export function RouterErrorBoundary() {
  // This hook gives access to any errors thrown in the route
  const error = useRouteError();
  
  console.error(error);
  
  return (
    <div>
      <h1>Oops! Something went wrong</h1>
      <p>We're sorry, an unexpected error has occurred.</p>
      <p>
        {error.statusText || error.message || "Unknown error"}
      </p>
      <Link to="/">
        Return to Home Page
      </Link>
    </div>
  );
}

// Traditional React error boundary class component
// This can be used for non-router errors
export class ClassErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error: error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    console.error("Error caught by error boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div>
          <h1>Something went wrong</h1>
          <p>We're sorry, an error occurred in the application.</p>
          <p>
            {this.state.error?.toString() || "Unknown error"}
          </p>
          <button onClick={() => window.location.href = '/'}>
            Return to Home Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
