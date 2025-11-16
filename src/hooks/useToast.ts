import { useContext, createContext } from 'react';
import { ToastProps } from '@/components/ui/enhanced-toast';

interface ToastContextType {
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, 'id' | 'onClose'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Convenience functions for common toast types
export const toast = {
  success: (title: string, description?: string, options?: Partial<ToastProps>) => {
    // This will be used by the ToastProvider context
    return { type: 'success' as const, title, description, ...options };
  },
  error: (title: string, description?: string, options?: Partial<ToastProps>) => {
    return { type: 'error' as const, title, description, ...options };
  },
  warning: (title: string, description?: string, options?: Partial<ToastProps>) => {
    return { type: 'warning' as const, title, description, ...options };
  },
  info: (title: string, description?: string, options?: Partial<ToastProps>) => {
    return { type: 'info' as const, title, description, ...options };
  },
};