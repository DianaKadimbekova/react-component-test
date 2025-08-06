import React, { useEffect, useRef } from "react";

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
  showCloseButton?: boolean;
}

const typeStyles: Record<ToastType, React.CSSProperties> = {
  success: { background: "#4BB543", color: "#fff" },
  error: { background: "#f44336", color: "#fff" },
  info: { background: "#6289a9ff", color: "#fff" },
  warning: { background: "#fff200ff", color: "#fff" },
};

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
  showCloseButton = true,
}) => {
  const timer = useRef<number | undefined>(undefined);

  const [visible, setVisible] = React.useState(false);

  useEffect(() => {
    setVisible(true);
    if (duration > 0) {
      timer.current = setTimeout(() => {
        setVisible(false);
        setTimeout(() => onClose && onClose(), 300);
      }, duration);
    }
    return () => clearTimeout(timer.current);
  }, [duration, onClose]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onClose && onClose(), 300);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        minWidth: 240,
        maxWidth: 400,
        padding: "16px 24px",
        borderRadius: 8,
        boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.3s, transform 0.3s",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        gap: 12,
        ...typeStyles[type],
      }}
      role="alert"
      aria-live="polite"
      data-testid="toast"
    >
      <span style={{ flex: 1 }}>{message}</span>
      {showCloseButton && (
        <button
          onClick={handleClose}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            fontWeight: 700,
            fontSize: 18,
            cursor: "pointer",
            marginLeft: 12,
          }}
          aria-label="Close"
        >
          ×
        </button>
      )}
    </div>
  );
};
