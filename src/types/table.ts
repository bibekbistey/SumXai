export type FieldType = 
  | 'text'
  | 'number'
  | 'select'
  | 'checkbox'
  | 'date'
  | 'phone'
  | 'currency'
  | 'percentage';

export interface FieldValidation {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface ColumnDef<T = any> {
  id: keyof T;
  header: string;
  accessorKey?: keyof T;
  type?: FieldType;
  options?: SelectOption[];
  validation?: FieldValidation;
  editable?: boolean;
  sortable?: boolean;
  filterable?: boolean;
  resizable?: boolean;
  width?: number;
  minWidth?: number;
  format?: (value: any) => string;
  parse?: (value: string) => any;
}

export interface EditableTableProps<T = any> {
  data: T[];
  columns: ColumnDef<T>[];
  onEdit?: (rowIndex: number, data: T) => void;
  onSave?: (rowIndex: number, data: T) => void;
  onDelete?: (rowIndex: number) => void;
  onCancel?: (rowIndex: number) => void;
  loading?: boolean;
  pageSize?: number;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  enableColumnResizing?: boolean;
}

export interface EditingState {
  rowIndex: number | null;
  fieldId: string | null;
  isEditing: boolean;
}

export interface ValidationError {
  fieldId: string;
  message: string;
}

export interface TableState<T = any> {
  data: T[];
  editingData: T[];
  editingState: EditingState;
  validationErrors: ValidationError[];
  sorting: {
    id: string;
    desc: boolean;
  }[];
  filtering: {
    id: string;
    value: string;
  }[];
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
}
