import React, { useState } from 'react';
import './Table.css';

export type TableAlign = 'start' | 'center' | 'end';
export type SortDirection = 'asc' | 'desc' | 'none';

export interface TableHead {
  key: string;
  children: React.ReactNode;
  isSortable?: boolean;
  width?: string | number;
}

export interface TableProps {
  headData: TableHead[];
  bodyData: Record<string, React.ReactNode>[];
  align?: TableAlign;
  hasOrder?: boolean;
  emptyContent?: React.ReactNode;
  render?: (row: Record<string, React.ReactNode>, key: string, index: number) => React.ReactNode;
}

export function Table({
  headData,
  bodyData,
  align = 'start',
  hasOrder = false,
  emptyContent = '데이터가 없습니다.',
  render,
}: TableProps) {
  const [sort, setSort] = useState<{ key: string; dir: SortDirection }>({ key: '', dir: 'none' });

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (prev.key !== key) return { key, dir: 'asc' };
      const next: SortDirection = prev.dir === 'asc' ? 'desc' : prev.dir === 'desc' ? 'none' : 'asc';
      return { key, dir: next };
    });
  };

  const sortedData = (() => {
    if (!hasOrder || sort.dir === 'none' || !sort.key) return bodyData;
    const sorted = [...bodyData].sort((a, b) => {
      const av = String(a[sort.key] ?? '');
      const bv = String(b[sort.key] ?? '');
      return av.localeCompare(bv, 'ko', { numeric: true });
    });
    return sort.dir === 'desc' ? sorted.reverse() : sorted;
  })();

  return (
    <table className={`nb-table nb-table--align-${align}`}>
      <thead>
        <tr>
          {headData.map((head) => {
            const sortable = hasOrder && head.isSortable;
            const active = sort.key === head.key && sort.dir !== 'none';
            return (
              <th
                key={head.key}
                style={{ width: head.width }}
                className={sortable ? 'nb-table__th--sortable' : ''}
                onClick={sortable ? () => toggleSort(head.key) : undefined}
                aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
              >
                <span className="nb-table__th-inner">
                  {head.children}
                  {sortable && (
                    <span className="nb-table__sort">
                      {active ? (sort.dir === 'asc' ? '▲' : '▼') : '⇅'}
                    </span>
                  )}
                </span>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {sortedData.length === 0 ? (
          <tr>
            <td className="nb-table__empty" colSpan={headData.length}>
              {emptyContent}
            </td>
          </tr>
        ) : (
          sortedData.map((row, index) => (
            <tr key={index}>
              {headData.map((head) => (
                <td key={head.key}>
                  {render ? render(row, head.key, index) : row[head.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default Table;
