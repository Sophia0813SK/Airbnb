import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Listing photo URL (shows placeholder if not provided) */
  image?: string;
  /** Listing title/name */
  title?: string;
  /** Listing location */
  location?: string;
  /** Nightly price (e.g., "$440/night") */
  price?: string;
  /** Star rating (e.g., 4.9) */
  rating?: number;
  /** Click handler for navigation */
  onClick?: () => void;
  /** Additional content */
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, image, title, location, price, rating, onClick, children, ...rest },
  ref,
) {
  const classes = [
    "ds-card",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // If children are provided, render as generic container
  if (children) {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" onClick={onClick} {...rest}>
        {children}
      </div>
    );
  }

  // Listing card structure
  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      {...rest}
    >
      {/* Image area with placeholder */}
      <div className="ds-card__image-wrapper">
        {image ? (
          <img src={image} alt={title || "Listing"} className="ds-card__image" />
        ) : (
          <div className="ds-card__image-placeholder" aria-hidden="true" />
        )}
        {/* Heart icon */}
        <button
          className="ds-card__favorite"
          aria-label="Add to favorites"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="white"
              stroke="white"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      {/* Content area */}
      <div className="ds-card__content">
        {/* Title and rating row */}
        <div className="ds-card__header">
          <h3 className="ds-card__title">{title || "Listing"}</h3>
          {rating !== undefined && (
            <span className="ds-card__rating">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {rating}
            </span>
          )}
        </div>

        {/* Location */}
        {location && <p className="ds-card__location">{location}</p>}

        {/* Price */}
        {price && <p className="ds-card__price">{price}</p>}
      </div>
    </div>
  );
});
