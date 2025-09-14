import React, { useState, useRef } from 'react';
import { cn, getInputSizeClasses, getInputVariantClasses } from '../utils';

interface InputFieldProps {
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

const InputField = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  showClearButton = false,
  showPasswordToggle = false,
  type = 'text',
  className = '',
  id,
  name,
  required = false,
  autoComplete,
  defaultValue,
}: InputFieldProps) => {
  const [inputType, setInputType] = useState(type);
  const inputRef = useRef<HTMLInputElement>(null);

  const sizeClasses = getInputSizeClasses(size as any);
  const variantClasses = getInputVariantClasses(variant as any, invalid, disabled);
  const isPassword = type === 'password' || showPasswordToggle;
  const showToggle = isPassword && !disabled;
  const showClear = showClearButton && value && !disabled;

  const handleClear = () => {
    if (inputRef.current) {
      const syntheticEvent = {
        target: { value: '' },
        currentTarget: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(syntheticEvent);
      inputRef.current.focus();
    }
  };

  const togglePasswordVisibility = () => {
    setInputType(prev => prev === 'password' ? 'text' : 'password');
  };


  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={id}
          className={cn(
            'block font-medium text-gray-700 mb-1',
            sizeClasses.label,
            disabled && 'text-gray-400',
            invalid && 'text-red-600'
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={name}
          type={inputType}
          {...(value !== undefined ? { value } : { defaultValue })}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          className={cn(
            'w-full',
            sizeClasses.input,
            variantClasses,
            showToggle && 'pr-20',
            showClear && 'pr-20',
            showToggle && showClear && 'pr-32'
          )}
          aria-invalid={invalid}
          aria-describedby={
            cn(
              helperText && `${id}-helper`,
              errorMessage && `${id}-error`
            )
          }
        />
        
        {/* Clear Button */}
        {showClear && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600"
            aria-label="Clear input"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
        
        {/* Password Toggle Button */}
        {showToggle && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className={cn(
              'absolute top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600',
              showClear ? 'right-8' : 'right-2'
            )}
            aria-label={inputType === 'password' ? 'Show password' : 'Hide password'}
          >
            {inputType === 'password' ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                />
              </svg>
            )}
          </button>
        )}
      </div>
      
      {/* Helper Text */}
      {helperText && !errorMessage && (
        <p
          id={`${id}-helper`}
          className={cn(
            'mt-1 text-gray-500',
            sizeClasses.helper
          )}
        >
          {helperText}
        </p>
      )}
      
      {/* Error Message */}
      {errorMessage && (
        <p
          id={`${id}-error`}
          className={cn(
            'mt-1 text-red-600',
            sizeClasses.helper
          )}
          role="alert"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default InputField;
