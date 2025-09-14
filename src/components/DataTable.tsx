import React, { useState, useMemo } from 'react';
import { cn, sortData, getRowKey } from '../utils';

interface TableRowProps {
  record: any;
  columns: any[];
  index: number;
  selected: boolean;
  onSelect: (record: any, selected: boolean) => void;
  selectable: boolean;
  rowKey: any;
}

const TableRow = ({
  record,
  columns,
  index,
  selected,
  onSelect,
  selectable,
  rowKey,
}: TableRowProps) => {
  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSelect(record, e.target.checked);
  };

  return (
    <tr className={cn(
      'border-b border-gray-200 hover:bg-gray-50 transition-colors',
      selected && 'bg-blue-50'
    )}>
      {selectable && (
        <td className="px-4 py-3">
          <input
            type="checkbox"
            checked={selected}
            onChange={handleSelect}
            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            aria-label={`Select row ${index + 1}`}
          />
        </td>
      )}
      {columns.map((column: any) => {
        const value = record[column.dataIndex];
        const cellContent = column.render ? column.render(value, record, index) : String(value || '');
        
        return (
          <td
            key={column.key}
            className={cn(
              'px-4 py-3 text-sm text-gray-900',
              column.align === 'center' && 'text-center',
              column.align === 'right' && 'text-right'
            )}
            style={{ width: column.width }}
          >
            {cellContent}
          </td>
        );
      })}
    </tr>
  );
};

interface DataTableProps {
  data: any[];
  columns: any[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: any[]) => void;
  className?: string;
  rowKey?: string;
  emptyText?: string;
  pagination?: any;
}

const DataTable = ({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  className = '',
  rowKey = 'id',
  emptyText = 'No data available',
  pagination,
}: DataTableProps) => {
  const [sortConfig, setSortConfig] = useState<any>(null);
  const [selectedRows, setSelectedRows] = useState<Set<any>>(new Set());

  const sortedData = useMemo(() => {
    return sortData(data, sortConfig, columns);
  }, [data, sortConfig, columns]);

  const handleSort = (key: string) => {
    const column = columns.find((col: any) => col.key === key);
    if (!column?.sortable) return;

    setSortConfig((prevConfig: any) => {
      if (prevConfig?.key === key) {
        return prevConfig.direction === 'asc'
          ? { key, direction: 'desc' }
          : null;
      }
      return { key, direction: 'asc' };
    });
  };

  const handleRowSelect = (record: any, selected: boolean) => {
    const key = getRowKey(record, rowKey, 0);
    const newSelectedRows = new Set(selectedRows);
    
    if (selected) {
      newSelectedRows.add(key);
    } else {
      newSelectedRows.delete(key);
    }
    
    setSelectedRows(newSelectedRows);
    
    const selectedRecords = data.filter((record: any) => 
      newSelectedRows.has(getRowKey(record, rowKey, 0))
    );
    
    onRowSelect?.(selectedRecords);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    const newSelectedRows = new Set();
    
    if (checked) {
      data.forEach((record: any) => {
        newSelectedRows.add(getRowKey(record, rowKey, 0));
      });
    }
    
    setSelectedRows(newSelectedRows);
    onRowSelect?.(checked ? data : []);
  };

  const isAllSelected = selectedRows.size === data.length && data.length > 0;
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < data.length;

  if (loading) {
    return (
      <div className={cn('w-full', className)}>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-sm text-gray-500">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={cn('w-full', className)}>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No data</h3>
            <p className="mt-1 text-sm text-gray-500">{emptyText}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {selectable && (
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      ref={(input) => {
                        if (input) input.indeterminate = isIndeterminate;
                      }}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      aria-label="Select all rows"
                    />
                  </th>
                )}
                {columns.map((column: any) => (
                  <th
                    key={column.key}
                    className={cn(
                      'px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
                      column.align === 'center' && 'text-center',
                      column.align === 'right' && 'text-right',
                      column.sortable && 'cursor-pointer hover:bg-gray-100 select-none'
                    )}
                    onClick={() => column.sortable && handleSort(column.key)}
                    style={{ width: column.width }}
                  >
                    <div className="flex items-center space-x-1">
                      <span>{column.title}</span>
                      {column.sortable && (
                        <div className="flex flex-col">
                          <svg
                            className={cn(
                              'w-3 h-3',
                              sortConfig?.key === column.key && sortConfig.direction === 'asc'
                                ? 'text-primary-600'
                                : 'text-gray-400'
                            )}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                          </svg>
                          <svg
                            className={cn(
                              'w-3 h-3 -mt-1',
                              sortConfig?.key === column.key && sortConfig.direction === 'desc'
                                ? 'text-primary-600'
                                : 'text-gray-400'
                            )}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedData.map((record, index) => {
                const key = getRowKey(record, rowKey as any, index);
                const isSelected = selectedRows.has(key);
                
                return (
                  <TableRow
                    key={key}
                    record={record}
                    columns={columns}
                    index={index}
                    selected={isSelected}
                    onSelect={handleRowSelect}
                    selectable={selectable}
                    rowKey={rowKey}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {pagination && (
          <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => pagination.onChange(pagination.current - 1, pagination.pageSize)}
                  disabled={pagination.current <= 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => pagination.onChange(pagination.current + 1, pagination.pageSize)}
                  disabled={pagination.current * pagination.pageSize >= pagination.total}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Showing{' '}
                    <span className="font-medium">
                      {(pagination.current - 1) * pagination.pageSize + 1}
                    </span>{' '}
                    to{' '}
                    <span className="font-medium">
                      {Math.min(pagination.current * pagination.pageSize, pagination.total)}
                    </span>{' '}
                    of{' '}
                    <span className="font-medium">{pagination.total}</span>{' '}
                    results
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <button
                      onClick={() => pagination.onChange(pagination.current - 1, pagination.pageSize)}
                      disabled={pagination.current <= 1}
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => pagination.onChange(pagination.current + 1, pagination.pageSize)}
                      disabled={pagination.current * pagination.pageSize >= pagination.total}
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataTable;
