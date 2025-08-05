// components/FormInput.tsx
import React from 'react';
import {
  useController,
  UseControllerProps,
  FieldValues
} from 'react-hook-form';

interface FormInputProps<TFieldValues extends FieldValues>
  extends UseControllerProps<TFieldValues> {
  label: string;
  type?: string;
}

export function FormInput<TFieldValues extends FieldValues = FieldValues>({
  control,
  name,
  rules,
  defaultValue,
  label,
  type = 'text'
}: FormInputProps<TFieldValues>) {
  const {
    field,
    fieldState: { error }
  } = useController({ control, name, rules, defaultValue });

  return (
    <div className="mb-4">
      <label htmlFor={name as string} className="block text-sm font-medium mb-1">
        {label}
      </label>
      <input
        id={name as string}
        type={type}
        {...field}
        className="w-full border p-2 rounded focus:outline-none focus:ring"
      />
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
}
