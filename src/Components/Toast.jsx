import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const bgClass = type === 'success' ? 'bg-success' : 'bg-danger';
  const icon = type === 'success' ? '✓' : '✕';

  return (
    <div className={`position-fixed top-0 end-0 ${bgClass} text-white p-3 m-3 rounded animate-slide-in`} style={{ zIndex: 1060, minWidth: '300px' }}>
      <div className="d-flex align-items-center gap-3">
        <span style={{ fontSize: '20px' }}>{icon}</span>
        <span>{message}</span>
        <button 
          onClick={onClose}
          className="btn-close btn-close-white"
          style={{ marginLeft: 'auto' }}
        />
      </div>
    </div>
  );
};

export default Toast;