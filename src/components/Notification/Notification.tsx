import React from 'react';
import './Notification.css';

export type NotificationStatus = 'info' | 'success' | 'warning' | 'error';

const icons: Record<NotificationStatus, string> = {
  info: 'ℹ',
  success: '✓',
  warning: '!',
  error: '×',
};

export interface NotificationProps {
  status?: NotificationStatus;
  title?: React.ReactNode;
  children?: React.ReactNode;
  showCloseButton?: boolean;
  onClose?: () => void;
}

export function Notification({
  status = 'info',
  title,
  children,
  showCloseButton = true,
  onClose,
}: NotificationProps) {
  return (
    <div className={`nb-noti nb-noti--${status}`} role="status">
      <span className="nb-noti__icon" aria-hidden="true">
        {icons[status]}
      </span>
      <div className="nb-noti__content">
        {title && <p className="nb-noti__title">{title}</p>}
        {children && <p className="nb-noti__desc">{children}</p>}
      </div>
      {showCloseButton && (
        <button type="button" className="nb-noti__close" aria-label="닫기" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}

export default Notification;
