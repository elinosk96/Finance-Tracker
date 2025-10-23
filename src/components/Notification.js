import React, { useEffect } from 'react';

const Notification = ({ message, type, onClose }) => {
  // `type` can be "success" or "error"
  
  useEffect(() => {
    if (message) {
      // Hide notification after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      // Cleanup timeout if message changes
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null; // Don't render the notification if there's no message

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: type === 'error' ? 'red' : 'green',
        color: 'white',
        padding: '10px 20px',
        borderRadius: '5px',
        zIndex: 9999,
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      {message}
    </div>
  );
};

export default Notification;
