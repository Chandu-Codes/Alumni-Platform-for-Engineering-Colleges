import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

/**
 * ToastProvider Component
 * 
 * A context provider component that manages toast notifications throughout the application.
 * It displays temporary notification messages that auto-dismiss after 3.5 seconds.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components that will have access to toast notifications
 * 
 * @returns {React.ReactElement} A Provider component wrapping children with a toast container overlay
 * 
 * @description
 * This component:
 * - Maintains a list of active toasts using React state
 * - Provides an `addToast` function via ToastContext for adding notifications
 * - Automatically removes toasts after 3.5 seconds
 * - Displays toast messages with type-specific icons (✅ success, ❌ error, ℹ️ info)
 * - Uses unique timestamps as toast IDs to identify and remove individual toasts
 * 
 * @example
 * // Wrap your app with ToastProvider
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 * 
 * // Then use in any child component
 * const addToast = useContext(ToastContext);
 * addToast('Success!', 'success');
 */
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{icons[t.type]}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
