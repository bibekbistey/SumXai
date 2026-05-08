'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  PaginationState,
  ColumnSizingState,
  ColumnResizeMode,
} from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Edit, Save, X, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { EditableTableProps, EditingState, ValidationError } from '@/types/table';
import { EditableInput } from './EditableInput';
import { formatField } from '@/utils/formatters';

export function EditableTable<T extends Record<string, any>>({
  data,
  columns,
  onEdit,
  onSave,
  onDelete,
  onCancel,
  loading = false,
  pageSize = 10,
  enableSorting = true,
  enableFiltering = true,
  enablePagination = true,
  enableColumnResizing = false,
}: EditableTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize,
  });
  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>({});
  const [editingState, setEditingState] = useState<EditingState>({
    rowIndex: null,
    fieldId: null,
    isEditing: false,
  });
  const [editingData, setEditingData] = useState<T[]>([...data]);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);

  // Update editingData when data prop changes
  React.useEffect(() => {
    setEditingData([...data]);
  }, [data]);

  const startEditing = useCallback((rowIndex: number, fieldId?: string) => {
    setEditingState({
      rowIndex,
      fieldId: fieldId || null,
      isEditing: true,
    });
    if (onEdit) {
      onEdit(rowIndex, editingData[rowIndex]);
    }
  }, [editingData, onEdit]);

  const cancelEditing = useCallback(() => {
    setEditingState({
      rowIndex: null,
      fieldId: null,
      isEditing: false,
    });
    setEditingData([...data]);
    setValidationErrors([]);
    if (onCancel && editingState.rowIndex !== null) {
      onCancel(editingState.rowIndex);
    }
  }, [data, onCancel, editingState.rowIndex]);

  const saveEditing = useCallback(() => {
    if (editingState.rowIndex === null) return;

    const rowIndex = editingState.rowIndex;

    // Validate all fields
    const errors: ValidationError[] = [];
    columns.forEach((column) => {
      if (column.validation && column.editable) {
        const value = editingData[rowIndex][column.id as string];
        const errorMessage = validateField(value, column.validation);
        if (errorMessage) {
          errors.push({
            fieldId: column.id as string,
            message: errorMessage,
          });
        }
      }
    });

    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors([]);
    setEditingState({
      rowIndex: null,
      fieldId: null,
      isEditing: false,
    });
    
    if (onSave) {
      onSave(editingState.rowIndex, editingData[editingState.rowIndex]);
    }
  }, [editingState.rowIndex, editingData, columns, onSave]);

  const deleteRow = useCallback((rowIndex: number) => {
    if (onDelete) {
      onDelete(rowIndex);
    }
  }, [onDelete]);

  const updateEditingData = useCallback((rowIndex: number, fieldId: string, value: any) => {
    setEditingData((prev) => {
      const newData = [...prev];
      newData[rowIndex] = {
        ...newData[rowIndex],
        [fieldId]: value,
      };
      return newData;
    });
  }, []);

  const validateField = (value: any, validation: any): string | null => {
    if (validation.required && (value === null || value === undefined || value === '')) {
      return 'This field is required';
    }
    if (validation.min !== undefined && typeof value === 'number' && value < validation.min) {
      return `Value must be at least ${validation.min}`;
    }
    if (validation.max !== undefined && typeof value === 'number' && value > validation.max) {
      return `Value must be at most ${validation.max}`;
    }
    if (validation.pattern && typeof value === 'string' && !validation.pattern.test(value)) {
      return 'Invalid format';
    }
    if (validation.custom) {
      return validation.custom(value);
    }
    return null;
  };

  // Create table columns
  const tableColumns = useMemo<ColumnDef<T>[]>(() => [
    ...columns.map((column) => ({
      id: column.id as string,
      header: column.header,
      accessorKey: column.accessorKey || (column.id as string),
      enableSorting: column.sortable !== false && enableSorting,
      enableColumnFilter: column.filterable !== false && enableFiltering,
      size: column.width || 150,
      minSize: column.minWidth || 50,
      cell: ({ row, getValue, column: col }: any) => {
        const value = getValue();
        const rowIndex = row.index;
        const isEditingRow = editingState.rowIndex === rowIndex;
        const isEditingCell = isEditingRow && 
          (editingState.fieldId === column.id || editingState.fieldId === null);
        const hasError = validationErrors.some(
          (error) => error.fieldId === column.id
        );

        if (isEditingCell && column.editable) {
          return (
            <div className="py-2">
              <EditableInput
                value={editingData[rowIndex][column.id as string]}
                type={column.type || 'text'}
                onChange={(newValue) => updateEditingData(rowIndex, column.id as string, newValue)}
                validation={column.validation}
                options={column.options}
                placeholder={`Enter ${column.header.toLowerCase()}`}
              />
            </div>
          );
        }

        const displayValue = column.format 
          ? column.format(value)
          : formatField(value, column.type || 'text');

        return (
          <div 
            className={`py-2 cursor-pointer ${hasError ? 'text-red-500' : ''}`}
            onClick={() => column.editable && startEditing(rowIndex, column.id as string)}
          >
            {displayValue}
          </div>
        );
      },
    })),
    {
      id: 'actions',
      header: 'Actions',
      size: 100,
      cell: ({ row }) => {
        const rowIndex = row.index;
        const isEditingRow = editingState.rowIndex === rowIndex;

        if (isEditingRow) {
          return (
            <div className="flex gap-2 py-2">
              <Button
                size="sm"
                onClick={saveEditing}
                className="h-8 px-2"
              >
                <Save className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={cancelEditing}
                className="h-8 px-2"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          );
        }

        return (
          <div className="flex gap-2 py-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => startEditing(rowIndex)}
              className="h-8 px-2"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => deleteRow(rowIndex)}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ], [columns, editingState, editingData, validationErrors, startEditing, saveEditing, cancelEditing, deleteRow, updateEditingData, enableSorting, enableFiltering]);

  const table = useReactTable({
    data: editingData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onColumnSizingChange: setColumnSizing,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      pagination,
      columnSizing,
    },
    columnResizeMode: enableColumnResizing ? 'onChange' : 'onEnd',
    manualSorting: false,
    manualFiltering: false,
    manualPagination: false,
  });

  return (
    <div className="space-y-4">
      {enableFiltering && (
        <div className="flex items-center gap-4">
          <Input
            placeholder="Search all columns..."
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="max-w-sm"
          />
          {validationErrors.length > 0 && (
            <Badge variant="destructive">
              {validationErrors.length} validation error(s)
            </Badge>
          )}
        </div>
      )}

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead 
                    key={header.id} 
                    style={{ 
                      width: header.getSize(),
                      minWidth: header.column.columnDef.minSize,
                      maxWidth: header.column.columnDef.maxSize,
                    }}
                    className="relative"
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={`flex items-center justify-between ${
                          header.column.getCanSort() ? 'cursor-pointer select-none hover:bg-accent rounded p-1' : ''
                        }`}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div className="flex items-center space-x-2">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {enableSorting && header.column.getCanSort() && (
                            <span className="ml-2">
                              {header.column.getIsSorted() === 'desc' ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : header.column.getIsSorted() === 'asc' ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronUp className="h-4 w-4 opacity-50" />
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    {enableColumnResizing && header.column.getCanResize() && (
                      <div
                        {...{
                          onMouseDown: header.getResizeHandler(),
                          onTouchStart: header.getResizeHandler(),
                          className: `absolute top-0 right-0 w-1 h-full cursor-col-resize bg-transparent hover:bg-primary/50 transition-colors ${
                            header.column.getIsResizing() ? 'bg-primary' : ''
                          }`,
                          style: {
                            transform: header.column.getIsResizing() ? 'scaleX(2)' : 'scaleX(1)',
                          },
                        }}
                      />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className={editingState.rowIndex === row.index ? 'bg-muted/50' : ''}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length + 1} className="h-24 text-center">
                  {loading ? 'Loading...' : 'No results.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {enablePagination && (
        <div className="flex items-center justify-between space-x-2 py-4">
          <div className="text-sm text-muted-foreground">
            Showing {table.getFilteredSelectedRowModel().rows.length} of{' '}
            {table.getFilteredRowModel().rows.length} row(s).
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
