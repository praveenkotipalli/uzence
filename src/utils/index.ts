// Utility functions for components

export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const getInputSizeClasses = (size: 'sm' | 'md' | 'lg') => {
  switch (size) {
    case 'sm':
      return {
        input: 'px-3 py-1.5 text-sm',
        label: 'text-sm',
        helper: 'text-xs',
      };
    case 'md':
      return {
        input: 'px-3 py-2 text-base',
        label: 'text-base',
        helper: 'text-sm',
      };
    case 'lg':
      return {
        input: 'px-4 py-3 text-lg',
        label: 'text-lg',
        helper: 'text-base',
      };
    default:
      return {
        input: 'px-3 py-2 text-base',
        label: 'text-base',
        helper: 'text-sm',
      };
  }
};

export const getInputVariantClasses = (
  variant: 'filled' | 'outlined' | 'ghost',
  invalid: boolean,
  disabled: boolean
) => {
  const baseClasses = 'border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0';
  
  if (disabled) {
    return `${baseClasses} bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed`;
  }
  
  if (invalid) {
    switch (variant) {
      case 'filled':
        return `${baseClasses} bg-red-50 border-red-300 text-red-900 focus:ring-red-500`;
      case 'outlined':
        return `${baseClasses} bg-white border-red-300 text-gray-900 focus:ring-red-500`;
      case 'ghost':
        return `${baseClasses} bg-transparent border-transparent text-red-900 focus:ring-red-500`;
      default:
        return `${baseClasses} bg-white border-red-300 text-gray-900 focus:ring-red-500`;
    }
  }
  
  switch (variant) {
    case 'filled':
      return `${baseClasses} bg-gray-50 border-gray-200 text-gray-900 focus:ring-primary-500 focus:border-primary-500`;
    case 'outlined':
      return `${baseClasses} bg-white border-gray-300 text-gray-900 focus:ring-primary-500 focus:border-primary-500`;
    case 'ghost':
      return `${baseClasses} bg-transparent border-transparent text-gray-900 focus:ring-primary-500 hover:bg-gray-50`;
    default:
      return `${baseClasses} bg-white border-gray-300 text-gray-900 focus:ring-primary-500 focus:border-primary-500`;
  }
};

export const sortData = <T>(
  data: T[],
  sortConfig: { key: string; direction: 'asc' | 'desc' } | null,
  columns: Array<{ key: string; dataIndex: keyof T }>
): T[] => {
  if (!sortConfig) return data;
  
  const column = columns.find(col => col.key === sortConfig.key);
  if (!column) return data;
  
  return [...data].sort((a, b) => {
    const aValue = a[column.dataIndex];
    const bValue = b[column.dataIndex];
    
    if (aValue === bValue) return 0;
    
    const comparison = aValue < bValue ? -1 : 1;
    return sortConfig.direction === 'asc' ? comparison : -comparison;
  });
};

export const getRowKey = <T>(
  record: T,
  rowKey: keyof T | ((record: T) => string | number),
  index: number
): string | number => {
  if (typeof rowKey === 'function') {
    return rowKey(record);
  }
  const value = record[rowKey];
  return (typeof value === 'string' || typeof value === 'number') ? value : index;
};
