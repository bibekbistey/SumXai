'use client';

import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldType, SelectOption, FieldValidation } from '@/types/table';
import { formatField, parseField, validateField } from '@/utils/formatters';

interface EditableInputProps {
  value: any;
  type: FieldType;
  onChange: (value: any) => void;
  validation?: FieldValidation;
  options?: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  onBlur?: () => void;
}

export const EditableInput: React.FC<EditableInputProps> = ({
  value,
  type,
  onChange,
  validation,
  options,
  placeholder,
  disabled,
  onBlur,
}) => {
  const [localValue, setLocalValue] = useState(() => formatField(value, type));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLocalValue(formatField(value, type));
    setError(null);
  }, [value, type]);

  const handleChange = (newValue: string) => {
    setLocalValue(newValue);
    
    const parsedValue = parseField(newValue, type);
    const validationError = validation ? validateField(parsedValue, validation) : null;
    
    setError(validationError);
    
    if (!validationError) {
      onChange(parsedValue);
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    onChange(checked);
  };

  const handleBlur = () => {
    if (onBlur) {
      onBlur();
    }
  };

  const renderInput = () => {
    switch (type) {
      case 'select':
        return (
          <Select
            value={localValue}
            onValueChange={handleChange}
            disabled={disabled}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options?.map((option) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'checkbox':
        return (
          <Checkbox
            checked={value}
            onCheckedChange={handleCheckboxChange}
            disabled={disabled}
          />
        );

      case 'number':
        return (
          <Input
            type="number"
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onBlur={handleBlur}
            className={error ? 'border-red-500' : ''}
          />
        );

      case 'date':
        return (
          <Input
            type="date"
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onBlur={handleBlur}
            className={error ? 'border-red-500' : ''}
          />
        );

      case 'phone':
        return (
          <Input
            type="tel"
            value={localValue}
            onChange={(e) => {
              const formatted = formatField(parseField(e.target.value, 'phone'), 'phone');
              setLocalValue(formatted);
              handleChange(e.target.value);
            }}
            placeholder="(555) 123-4567"
            disabled={disabled}
            onBlur={handleBlur}
            className={error ? 'border-red-500' : ''}
          />
        );

      case 'currency':
        return (
          <Input
            type="text"
            value={localValue}
            onChange={(e) => {
              const formatted = formatField(parseField(e.target.value, 'currency'), 'currency');
              setLocalValue(formatted);
              handleChange(e.target.value);
            }}
            placeholder="$0.00"
            disabled={disabled}
            onBlur={handleBlur}
            className={error ? 'border-red-500' : ''}
          />
        );

      case 'percentage':
        return (
          <Input
            type="text"
            value={localValue}
            onChange={(e) => {
              const formatted = formatField(parseField(e.target.value, 'percentage'), 'percentage');
              setLocalValue(formatted);
              handleChange(e.target.value);
            }}
            placeholder="0.00%"
            disabled={disabled}
            onBlur={handleBlur}
            className={error ? 'border-red-500' : ''}
          />
        );

      default:
        return (
          <Input
            type="text"
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onBlur={handleBlur}
            className={error ? 'border-red-500' : ''}
          />
        );
    }
  };

  return (
    <div className="w-full">
      {renderInput()}
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
};
