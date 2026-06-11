import { useState } from 'react';
import './Pagination.css';

export interface PaginationProps {
  totalCount: number;
  pageSize?: number;
  activePage?: number;
  defaultActivePage?: number;
  onChange?: (page: number) => void;
  /** 가운데 노출할 페이지 개수 */
  visiblePageRange?: number;
}

export function Pagination({
  totalCount,
  pageSize = 10,
  activePage,
  defaultActivePage = 1,
  onChange,
  visiblePageRange = 5,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const isControlled = activePage !== undefined;
  const [internal, setInternal] = useState(defaultActivePage);
  const current = Math.min(isControlled ? activePage : internal, totalPages);

  const go = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const half = Math.floor(visiblePageRange / 2);
  let start = Math.max(1, current - half);
  const end = Math.min(totalPages, start + visiblePageRange - 1);
  start = Math.max(1, end - visiblePageRange + 1);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <nav className="nb-pagination" aria-label="페이지네이션">
      <button
        type="button"
        className="nb-pagination__arrow"
        disabled={current === 1}
        onClick={() => go(current - 1)}
        aria-label="이전"
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className={`nb-pagination__page ${p === current ? 'nb-pagination__page--active' : ''}`}
          aria-current={p === current ? 'page' : undefined}
          onClick={() => go(p)}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="nb-pagination__arrow"
        disabled={current === totalPages}
        onClick={() => go(current + 1)}
        aria-label="다음"
      >
        ›
      </button>
    </nav>
  );
}

export default Pagination;
