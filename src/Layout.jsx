import React from 'react';
import { Outlet, Link } from 'react-router-dom';

// This is a simple layout component that will be used for all pages
function Layout() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      {/* Header - will appear on all pages */}
      <header style={{ 
        backgroundColor: '#4CAF50', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <h1>My Simple App</h1>
      </header>

      {/* Navigation - will appear on all pages */}
      <nav style={{ 
        backgroundColor: '#f1f1f1', 
        padding: '10px', 
        borderRadius: '5px',
        marginBottom: '20px' 
      }}>
        <ul style={{ 
          display: 'flex', 
          listStyle: 'none', 
          justifyContent: 'center',
          gap: '20px',
          margin: 0,
          padding: 0
        }}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/error-test">Test Error</Link></li>
          <li><Link to="/table">Table Demo</Link></li>
        </ul>
      </nav>

      {/* Content area - THIS WILL CHANGE BASED ON ROUTE */}
      <main style={{ 
        backgroundColor: '#f9f9f9', 
        padding: '20px', 
        borderRadius: '5px',
        minHeight: '300px'
      }}>
        {/* This is where the Outlet magic happens!
            The child route component will be rendered here */}
        <Outlet />
      </main>

      {/* Footer - will appear on all pages */}
      <footer style={{ 
        backgroundColor: '#333', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        marginTop: '20px',
        textAlign: 'center'
      }}>
        <p>© 2025 My Simple App</p>
      </footer>
    </div>
  );
}

export default Layout;
