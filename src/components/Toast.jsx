import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useDashboard();

  if (toasts.length === 0) return null;

  return (
    <div style={styles.container}>
      {toasts.map((toast) => {
        let Icon = Info;
        let iconColor = 'var(--primary)';
        let borderLeft = '4px solid var(--primary)';
        
        if (toast.type === 'success') {
          Icon = CheckCircle;
          iconColor = 'var(--success)';
          borderLeft = '4px solid var(--success)';
        } else if (toast.type === 'warning') {
          Icon = AlertTriangle;
          iconColor = 'var(--warning)';
          borderLeft = '4px solid var(--warning)';
        } else if (toast.type === 'info') {
          Icon = Info;
          iconColor = 'var(--secondary)';
          borderLeft = '4px solid var(--secondary)';
        }

        return (
          <div key={toast.id} style={{ ...styles.toast, borderLeft }} className="animate-slide-up">
            <Icon size={18} color={iconColor} style={{ flexShrink: 0 }} />
            <span style={styles.message}>{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} style={styles.closeBtn}>
              <X size={14} color="var(--text-muted)" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: '24px',
    right: '24px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    pointerEvents: 'none',
  },
  toast: {
    pointerEvents: 'auto',
    background: 'var(--card-bg)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid var(--card-border)',
    borderRadius: '8px',
    padding: '12px 16px',
    minWidth: '280px',
    maxWidth: '400px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: 'var(--shadow-lg)',
  },
  message: {
    fontSize: '0.85rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
    lineHeight: '1.4',
    flexGrow: 1,
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '2px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};
