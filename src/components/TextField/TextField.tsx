import React from 'react';
import './TextField.css';

export type TextFieldSize = 'l' | 'm' | 's';

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  size?: TextFieldSize;
  /** 입력 앞 영역 (아이콘/단위 등) */
  prefix?: React.ReactNode;
  /** 입력 뒤 영역 */
  suffix?: React.ReactNode;
  /** 도움말/에러 메시지 */
  helperText?: React.ReactNode;
  /** 에러 상태 */
  error?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
  boxRef?: React.Ref<HTMLDivElement>;
}

export function TextField({
  size = 'm',
  prefix,
  suffix,
  helperText,
  error = false,
  disabled,
  className,
  inputRef,
  boxRef,
  ...rest
}: TextFieldProps) {
  const boxClasses = [
    'nb-textfield__box',
    `nb-textfield__box--${size}`,
    error ? 'nb-textfield__box--error' : '',
    disabled ? 'nb-textfield__box--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={['nb-textfield', className ?? ''].filter(Boolean).join(' ')}>
      <div ref={boxRef} className={boxClasses}>
        {prefix && <span className="nb-textfield__affix">{prefix}</span>}
        <input ref={inputRef} className="nb-textfield__input" disabled={disabled} {...rest} />
        {suffix && <span className="nb-textfield__affix">{suffix}</span>}
      </div>
      {helperText != null && (
        <p className={`nb-textfield__helper ${error ? 'nb-textfield__helper--error' : ''}`}>
          {helperText}
        </p>
      )}
    </div>
  );
}

export default TextField;
