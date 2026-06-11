import React, { useEffect } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import './Dialog.css';

export type DialogSize = 's' | 'm' | 'l';
export type DialogPosition = 'center' | 'top' | 'bottom';

interface DialogFooterButton extends ButtonProps {
  label?: React.ReactNode;
}

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  header?: {
    mainTitle?: React.ReactNode;
    description?: React.ReactNode;
    showCloseButton?: boolean;
  };
  children?: React.ReactNode;
  footer?: {
    primaryButton?: DialogFooterButton;
    secondaryButton?: DialogFooterButton;
    buttonFit?: 'full' | 'fit';
  };
  size?: DialogSize;
  position?: DialogPosition;
  backdrop?: boolean;
  closeOnBackdropClick?: boolean;
  closeOnEsc?: boolean;
}

export function Dialog({
  open,
  onClose,
  header,
  children,
  footer,
  size = 'm',
  position = 'center',
  backdrop = true,
  closeOnBackdropClick = true,
  closeOnEsc = true,
}: DialogProps) {
  useEffect(() => {
    if (!open || !closeOnEsc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeOnEsc, onClose]);

  if (!open) return null;

  const footerButtons = footer
    ? [footer.secondaryButton, footer.primaryButton].filter(Boolean)
    : [];

  return (
    <div
      className={`nb-dialog__overlay nb-dialog__overlay--${position} ${
        backdrop ? '' : 'nb-dialog__overlay--no-backdrop'
      }`}
      onClick={() => closeOnBackdropClick && onClose?.()}
    >
      <div
        className={`nb-dialog nb-dialog--${size}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {header && (
          <div className="nb-dialog__header">
            <div>
              {header.mainTitle && <h2 className="nb-dialog__title">{header.mainTitle}</h2>}
              {header.description && (
                <p className="nb-dialog__description">{header.description}</p>
              )}
            </div>
            {header.showCloseButton && (
              <button type="button" className="nb-dialog__close" aria-label="닫기" onClick={onClose}>
                ×
              </button>
            )}
          </div>
        )}
        {children != null && <div className="nb-dialog__body">{children}</div>}
        {footerButtons.length > 0 && (
          <div className={`nb-dialog__footer nb-dialog__footer--${footer?.buttonFit ?? 'fit'}`}>
            {footer?.secondaryButton && (
              <Button
                variant="outlined"
                semanticColor="secondary"
                {...footer.secondaryButton}
              >
                {footer.secondaryButton.label ?? '취소'}
              </Button>
            )}
            {footer?.primaryButton && (
              <Button variant="filled" semanticColor="primary" {...footer.primaryButton}>
                {footer.primaryButton.label ?? '확인'}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dialog;
