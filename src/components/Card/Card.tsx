import React from 'react';
import './Card.css';

export type CardVariant = 'filled' | 'outlined';
export type CardImageRatio = '16:9' | '4:3' | '1:1' | '3:2';

export interface CardProps {
  image?: {
    src?: string;
    customImage?: React.ReactNode;
    imageRatio?: CardImageRatio;
    alt?: string;
  };
  body?: {
    title?: React.ReactNode;
    description?: React.ReactNode;
    footer?: React.ReactNode;
  };
  variant?: CardVariant;
  width?: number;
  children?: React.ReactNode;
  onClick?: () => void;
}

const ratioMap: Record<CardImageRatio, string> = {
  '16:9': '56.25%',
  '4:3': '75%',
  '1:1': '100%',
  '3:2': '66.66%',
};

export function Card({
  image,
  body,
  variant = 'outlined',
  width,
  children,
  onClick,
}: CardProps) {
  return (
    <div
      className={`nb-card nb-card--${variant} ${onClick ? 'nb-card--clickable' : ''}`}
      style={{ width: width ? `${width}px` : undefined }}
      onClick={onClick}
    >
      {image && (
        <div
          className="nb-card__image"
          style={{ paddingTop: ratioMap[image.imageRatio ?? '16:9'] }}
        >
          {image.customImage ? (
            <div className="nb-card__image-inner">{image.customImage}</div>
          ) : image.src ? (
            <img className="nb-card__image-inner" src={image.src} alt={image.alt ?? ''} />
          ) : (
            <div className="nb-card__image-inner nb-card__image-placeholder">No Image</div>
          )}
        </div>
      )}
      {(body || children) && (
        <div className="nb-card__body">
          {body?.title && <h3 className="nb-card__title">{body.title}</h3>}
          {body?.description && <p className="nb-card__description">{body.description}</p>}
          {children}
          {body?.footer && <div className="nb-card__footer">{body.footer}</div>}
        </div>
      )}
    </div>
  );
}

export default Card;
