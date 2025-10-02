import React from 'react';
import { ErrorBoundaryExample } from './ErrorHandlingExample';
import { PortalsExample } from './PortalsExample';
import './PortalAndErrorStyles.css';

/**
 * Demo component to show Error Handling and React Portals examples
 */
function ErrorAndPortalDemo() {
  const [showExample, setShowExample] = React.useState('error'); // 'error' or 'portal'
  
  return (
    <div className="demo-container">
      <div className="tabs">
        <button 
          className={showExample === 'error' ? 'active' : ''} 
          onClick={() => setShowExample('error')}
        >
          Error Handling Examples
        </button>
        <button 
          className={showExample === 'portal' ? 'active' : ''} 
          onClick={() => setShowExample('portal')}
        >
          React Portals Examples
        </button>
      </div>
      
      <div className="content">
        {showExample === 'error' ? <ErrorBoundaryExample /> : <PortalsExample />}
      </div>
      
      {/* Portal root element for modal example */}
      <div id="portal-root"></div>
    </div>
  );
}

export default ErrorAndPortalDemo;
