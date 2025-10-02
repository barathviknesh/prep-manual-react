import React from 'react';
import ReactDOM from 'react-dom';

/**
 * React Portals Example
 * 
 * Portals provide a way to render children into a DOM node that exists outside 
 * the DOM hierarchy of the parent component.
 * 
 * Common uses:
 * - Modals
 * - Tooltips
 * - Floating menus
 * - Widgets that should visually "break out" of their container
 */

// 1. Simple Modal using Portal
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  
  // Create portal to render modal outside the normal DOM hierarchy
  return ReactDOM.createPortal(
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <div className="modal-content">
          {children}
        </div>
      </div>
    </div>,
    // This is where the portal will be mounted in the DOM
    document.getElementById('portal-root') || document.body
  );
}

// 2. Tooltip using Portal
function Tooltip({ text, position, isVisible, anchorEl, children }) {
  if (!isVisible || !anchorEl) return null;
  
  // Calculate position based on the anchor element
  const getPosition = () => {
    const rect = anchorEl.getBoundingClientRect();
    
    const positions = {
      top: {
        top: rect.top - 10,
        left: rect.left + rect.width / 2
      },
      bottom: {
        top: rect.bottom + 10,
        left: rect.left + rect.width / 2
      },
      left: {
        top: rect.top + rect.height / 2,
        left: rect.left - 10
      },
      right: {
        top: rect.top + rect.height / 2,
        left: rect.right + 10
      }
    };
    
    return positions[position] || positions.top;
  };
  
  const tooltipStyle = {
    position: 'fixed',
    ...getPosition(),
    transform: 'translate(-50%, -50%)',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '4px',
    zIndex: 1000
  };
  
  return ReactDOM.createPortal(
    <div style={tooltipStyle}>
      {text}
    </div>,
    document.body
  );
}

// 3. Context Menu using Portal
function ContextMenu({ x, y, isVisible, items, onClose }) {
  if (!isVisible) return null;
  
  const menuStyle = {
    position: 'fixed',
    top: `${y}px`,
    left: `${x}px`,
    backgroundColor: 'white',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
    borderRadius: '4px',
    zIndex: 1000,
    minWidth: '150px'
  };
  
  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => onClose();
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [onClose]);
  
  return ReactDOM.createPortal(
    <div style={menuStyle}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item, index) => (
          <li 
            key={index}
            style={{ padding: '8px 16px', cursor: 'pointer' }}
            onClick={(e) => {
              e.stopPropagation();
              item.onClick();
              onClose();
            }}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>,
    document.body
  );
}

// 4. Main Example Component
export function PortalsExample() {
  // State for Modal
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  
  // State for Tooltip
  const [tooltipVisible, setTooltipVisible] = React.useState(false);
  const [tooltipAnchor, setTooltipAnchor] = React.useState(null);
  
  // State for Context Menu
  const [contextMenu, setContextMenu] = React.useState({
    visible: false,
    x: 0,
    y: 0
  });
  
  // Context menu items
  const menuItems = [
    { label: 'Copy', onClick: () => console.log('Copy clicked') },
    { label: 'Cut', onClick: () => console.log('Cut clicked') },
    { label: 'Paste', onClick: () => console.log('Paste clicked') },
  ];
  
  // Event handler for right-click
  const handleRightClick = (e) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY
    });
  };
  
  return (
    <div className="portals-example">
      <h1>React Portals Examples</h1>
      
      {/* Modal Example */}
      <div className="example-section">
        <h2>Modal Portal Example</h2>
        <p>
          Modals are one of the most common use cases for portals. They need to visually
          appear above everything else and break out of any containing elements with
          overflow or z-index constraints.
        </p>
        
        <button onClick={() => setIsModalOpen(true)}>
          Open Modal
        </button>
        
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h3>This is a Modal</h3>
          <p>
            This modal is rendered outside the normal DOM hierarchy using React Portal.
            Even though the Modal component is a child of the PortalsExample component,
            it's actually rendered directly into the document body.
          </p>
        </Modal>
      </div>
      
      {/* Tooltip Example */}
      <div className="example-section">
        <h2>Tooltip Portal Example</h2>
        <p>
          Tooltips need to appear above other elements and might need to break out of
          their container if it has overflow or positioning constraints.
        </p>
        
        <button
          ref={(node) => setTooltipAnchor(node)}
          onMouseEnter={() => setTooltipVisible(true)}
          onMouseLeave={() => setTooltipVisible(false)}
        >
          Hover for Tooltip
        </button>
        
        <Tooltip
          text="This tooltip is rendered with a portal!"
          position="top"
          isVisible={tooltipVisible}
          anchorEl={tooltipAnchor}
        />
      </div>
      
      {/* Context Menu Example */}
      <div 
        className="example-section context-menu-area"
        onContextMenu={handleRightClick}
        style={{ 
          padding: '20px', 
          border: '1px dashed #ccc', 
          backgroundColor: '#f9f9f9' 
        }}
      >
        <h2>Context Menu Portal Example</h2>
        <p>
          Right-click anywhere in this area to open a context menu that's rendered
          using a portal to the document body.
        </p>
        
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          isVisible={contextMenu.visible}
          items={menuItems}
          onClose={() => setContextMenu({ ...contextMenu, visible: false })}
        />
      </div>
      
      {/* Why Use Portals section */}
      <div className="example-section">
        <h2>Why Use Portals?</h2>
        <ul>
          <li>
            <strong>Breaking out of container constraints</strong>: When a component is deeply nested in the DOM hierarchy
            with CSS that would interfere with its appearance (like overflow: hidden, z-index, etc.)
          </li>
          <li>
            <strong>Global UI elements</strong>: For components like modals, tooltips, popovers that logically
            exist above the rest of the UI
          </li>
          <li>
            <strong>Event bubbling</strong>: Even though the portal can render anywhere in the DOM, event
            bubbling still works as expected through the React component tree
          </li>
          <li>
            <strong>Accessibility</strong>: Helps maintain proper focus management and screen reader
            accessibility compared to manually manipulating DOM outside of React
          </li>
        </ul>
      </div>
    </div>
  );
}

export { Modal, Tooltip, ContextMenu };
