import React, { useState } from 'react';
import './Tooltip.css';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export type TooltipType = 'default' | 'box';

export interface TooltipProps {
  /** 툴팁에 표시할 내용 */
  contents: React.ReactNode;
  children: React.ReactNode;
  placement?: TooltipPlacement;
  /** 강제로 보이기 (제어형) */
  show?: boolean;
  type?: TooltipType;
  offset?: number;
}

export function Tooltip({
  contents,
  children,
  placement = 'top',
  show,
  type = 'default',
  offset = 8,
}: TooltipProps) {
  const [hovered, setHovered] = useState(false);
  const visible = show ?? hovered;

  const style = { '--nb-tooltip-offset': `${offset}px` } as React.CSSProperties;

  return (
    <span
      className="nb-tooltip-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
    >
      {children}
      <span
        role="tooltip"
        className={[
          'nb-tooltip',
          `nb-tooltip--${placement}`,
          `nb-tooltip--${type}`,
          visible ? 'nb-tooltip--visible' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={style}
      >
        {contents}
      </span>
    </span>
  );
}

export default Tooltip;
