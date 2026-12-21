import { useEffect } from 'react';

// A short message at the bottom of the screen that confirms an action.
// `toast` looks like { message: 'Student added', type: 'success' | 'error' } or null.
// The wrapper is always on the page, so screen readers announce new messages.
const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div className="toast-region" aria-live="polite">
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          <span>{toast.message}</span>
          <button type="button" className="toast__close" onClick={onClose} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default Toast;
