import { ColumnDef } from '@/types/table';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  salary: number;
  bonus: number;
  startDate: string;
  isActive: boolean;
  performance: number;
}

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@company.com',
    phone: '5551234567',
    department: 'Engineering',
    salary: 85000,
    bonus: 5000,
    startDate: '2022-01-15',
    isActive: true,
    performance: 95,
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    phone: '5559876543',
    department: 'Marketing',
    salary: 72000,
    bonus: 3000,
    startDate: '2021-06-01',
    isActive: true,
    performance: 88,
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@company.com',
    phone: '5554567890',
    department: 'Sales',
    salary: 68000,
    bonus: 4500,
    startDate: '2023-03-10',
    isActive: false,
    performance: 72,
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@company.com',
    phone: '5552345678',
    department: 'Engineering',
    salary: 92000,
    bonus: 6000,
    startDate: '2020-11-20',
    isActive: true,
    performance: 92,
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie.wilson@company.com',
    phone: '5553456789',
    department: 'HR',
    salary: 65000,
    bonus: 2000,
    startDate: '2022-08-05',
    isActive: true,
    performance: 85,
  },
  {
    id: 6,
    name: 'Diana Martinez',
    email: 'diana.martinez@company.com',
    phone: '5555678901',
    department: 'Finance',
    salary: 78000,
    bonus: 4000,
    startDate: '2021-12-15',
    isActive: true,
    performance: 90,
  },
  {
    id: 7,
    name: 'Edward Davis',
    email: 'edward.davis@company.com',
    phone: '5556789012',
    department: 'Engineering',
    salary: 88000,
    bonus: 5500,
    startDate: '2023-01-10',
    isActive: false,
    performance: 78,
  },
  {
    id: 8,
    name: 'Fiona Garcia',
    email: 'fiona.garcia@company.com',
    phone: '5557890123',
    department: 'Marketing',
    salary: 70000,
    bonus: 3500,
    startDate: '2022-05-20',
    isActive: true,
    performance: 87,
  },
];

export const userColumns: ColumnDef<User>[] = [
  {
    id: 'id',
    header: 'ID',
    type: 'number',
    editable: false,
    sortable: true,
    filterable: true,
  },
  {
    id: 'name',
    header: 'Name',
    type: 'text',
    editable: true,
    sortable: true,
    filterable: true,
    validation: {
      required: true,
      min: 2,
      pattern: /^[a-zA-Z\s]+$/,
    },
  },
  {
    id: 'email',
    header: 'Email',
    type: 'text',
    editable: true,
    sortable: true,
    filterable: true,
    validation: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
  },
  {
    id: 'phone',
    header: 'Phone',
    type: 'phone',
    editable: true,
    sortable: false,
    filterable: true,
    validation: {
      required: true,
      pattern: /^\d{10}$/,
    },
  },
  {
    id: 'department',
    header: 'Department',
    type: 'select',
    editable: true,
    sortable: true,
    filterable: true,
    options: [
      { label: 'Engineering', value: 'Engineering' },
      { label: 'Marketing', value: 'Marketing' },
      { label: 'Sales', value: 'Sales' },
      { label: 'HR', value: 'HR' },
      { label: 'Finance', value: 'Finance' },
    ],
    validation: {
      required: true,
    },
  },
  {
    id: 'salary',
    header: 'Salary',
    type: 'currency',
    editable: true,
    sortable: true,
    filterable: false,
    validation: {
      required: true,
      min: 30000,
    },
  },
  {
    id: 'bonus',
    header: 'Bonus',
    type: 'currency',
    editable: true,
    sortable: true,
    filterable: false,
    validation: {
      required: true,
      min: 0,
    },
  },
  {
    id: 'startDate',
    header: 'Start Date',
    type: 'date',
    editable: true,
    sortable: true,
    filterable: true,
    validation: {
      required: true,
    },
  },
  {
    id: 'isActive',
    header: 'Active',
    type: 'checkbox',
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: 'performance',
    header: 'Performance',
    type: 'percentage',
    editable: true,
    sortable: true,
    filterable: false,
    validation: {
      required: true,
      min: 0,
      max: 100,
    },
  },
];
