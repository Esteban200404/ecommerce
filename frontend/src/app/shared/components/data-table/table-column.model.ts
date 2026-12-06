export type TableColumnType = 'text' | 'bold' | 'code' | 'badge' | 'status' | 'stacked';

export interface TableColumn<T = any> {
  key: keyof T & string;
  label: string;
  type?: TableColumnType;
  subKey?: keyof T & string;
  truncate?: boolean;
  formatter?: (row: T) => string;
}
