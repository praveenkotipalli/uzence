// InputField component types
export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  type?: 'text' | 'password' | 'email' | 'number';
  className?: string;
  id?: string;
  name?: string;
  required?: boolean;
  autoComplete?: string;
  defaultValue?: string;
}

// DataTable component types
export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
  rowKey?: keyof T | ((record: T) => string | number);
  emptyText?: string;
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

export interface TableRowProps<T> {
  record: T;
  columns: Column<T>[];
  index: number;
  selected: boolean;
  onSelect: (record: T, selected: boolean) => void;
  selectable: boolean;
  rowKey: keyof T | ((record: T) => string | number);
}
