import React from 'react';

const Modal = ({ isVisible, children, onClose }) => {
  return (
    <div className={'modal'} style={{ display: isVisible ? 'block' : 'none' }} onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>&times;</span>
        {children}
      </div>
    </div>
  );
};

export default Modal;
