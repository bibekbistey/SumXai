import { FieldValidation, FieldType } from '@/types/table';

export const formatCurrency = (value: number | string): string => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
};

export const parseCurrency = (value: string): number => {
  const cleaned = value.replace(/[^0-9.-]/g, '');
  return parseFloat(cleaned) || 0;
};

export const formatPercentage = (value: number | string): string => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '';
  return `${num.toFixed(2)}%`;
};

export const parsePercentage = (value: string): number => {
  const cleaned = value.replace(/[^0-9.-]/g, '');
  return parseFloat(cleaned) || 0;
};

export const formatPhone = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length === 0) return '';
  
  if (cleaned.length <= 3) {
    return cleaned;
  } else if (cleaned.length <= 6) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
  } else {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
  }
};

export const parsePhone = (value: string): string => {
  return value.replace(/\D/g, '');
};

export const formatDate = (value: string | Date): string => {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
};

export const parseDate = (value: string): Date => {
  return new Date(value);
};

export const formatField = (value: any, type: FieldType): string => {
  switch (type) {
    case 'currency':
      return formatCurrency(value);
    case 'percentage':
      return formatPercentage(value);
    case 'phone':
      return formatPhone(value);
    case 'date':
      return formatDate(value);
    case 'number':
      return value?.toString() || '';
    default:
      return value?.toString() || '';
  }
};

export const parseField = (value: string, type: FieldType): any => {
  switch (type) {
    case 'currency':
      return parseCurrency(value);
    case 'percentage':
      return parsePercentage(value);
    case 'phone':
      return parsePhone(value);
    case 'date':
      return parseDate(value);
    case 'number':
      return parseFloat(value) || 0;
    case 'checkbox':
      return value === 'true' || value === '1';
    default:
      return value;
  }
};

export const validateField = (value: any, validation: FieldValidation): string | null => {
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
