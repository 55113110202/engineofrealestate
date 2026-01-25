import { FIELD_METADATA, FieldMetadata } from '@/lib/fieldMapping';
import TagsInput from './TagsInput';
import ImageUpload from './ImageUpload';
import RichTextEditor from './RichTextEditor';

interface DynamicFieldProps {
  fieldKey: string;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

export default function DynamicField({
  fieldKey,
  value,
  onChange,
  error,
}: DynamicFieldProps) {
  const metadata: FieldMetadata = FIELD_METADATA[fieldKey];

  if (!metadata) {
    return null;
  }

  const {
    type,
    label,
    placeholder,
    required,
    min,
    max,
    maxLength,
    rows,
    options,
    suggestions,
    accept,
    multiple,
    maxFiles,
    helpText,
  } = metadata;

  const baseClasses =
    'w-full px-4 py-3 border-2 focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] bg-white border-[#E5E5E5] placeholder:text-[#999999]';
  const errorClasses = error
    ? 'border-red-400 focus:border-red-400'
    : '';
  const inputClasses = `${baseClasses} ${errorClasses}`;

  const renderField = () => {
    switch (type) {
      case 'text':
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={inputClasses}
            required={required}
            maxLength={maxLength}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            value={value ?? ''}
            onChange={(e) => {
              const val = e.target.value;
              onChange(val === '' ? undefined : Number(val));
            }}
            placeholder={placeholder}
            className={inputClasses}
            required={required}
            min={min}
            max={max}
          />
        );

      case 'select':
        return (
          <select
            value={value || ''}
            onChange={(e) => {
              const val = e.target.value;
              onChange(val === '' ? undefined : val);
            }}
            className={inputClasses}
            required={required}
            style={{ color: '#2d2d2d' }}
          >
            <option value="" style={{ color: '#999999' }}>Select {label}</option>
            {options?.map((option) => (
              <option key={option} value={option} style={{ color: '#2d2d2d' }}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'radio':
        // Set default value to 'No' for is_odd_dimention field if no value is set
        if (fieldKey === 'is_odd_dimention' && !value) {
          onChange('No');
        }
        
        return (
          <div className="flex space-x-4">
            {options?.map((option) => (
              <label key={option} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name={fieldKey}
                  value={option}
                  checked={value === option || (fieldKey === 'is_odd_dimention' && !value && option === 'No')}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-4 h-4 accent-[#D89E28]"
                  required={required}
                />
                <span className="text-[#2d2d2d] font-light">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'textarea':
        if (fieldKey === 'description') {
          return (
            <RichTextEditor
              value={value || ''}
              onChange={onChange}
              placeholder={placeholder}
              maxLength={maxLength}
              error={error}
            />
          );
        }
        return (
          <div>
            <textarea
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className={inputClasses}
              required={required}
              maxLength={maxLength}
              rows={rows || 4}
            />
            {maxLength && (
              <div className="mt-1 text-xs text-[#666666] text-right font-light">
                {(value || '').length}/{maxLength} characters
              </div>
            )}
          </div>
        );

      case 'tags':
        return (
          <TagsInput
            value={value || []}
            onChange={onChange}
            suggestions={suggestions || []}
            placeholder={`Add ${label.toLowerCase()}...`}
          />
        );

      case 'file':
        return (
          <ImageUpload
            value={value || []}
            onChange={onChange}
            accept={accept}
            multiple={multiple}
            maxFiles={maxFiles}
          />
        );

      case 'checkbox':
        return (
          <div className="flex items-center justify-between">
            <span className="text-sm font-light text-[#2d2d2d]">{label}</span>
            <button
              type="button"
              onClick={() => onChange(!value)}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#D89E28] focus:ring-offset-2 shadow-sm ${
                value ? 'bg-[#D89E28]' : 'bg-[#E5E5E5]'
              }`}
              style={{
                boxShadow: value ? '0 2px 4px rgba(216, 158, 40, 0.2)' : '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              role="switch"
              aria-checked={value || false}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-all duration-300 ease-in-out shadow-md ${
                  value ? 'translate-x-6 scale-105' : 'translate-x-1 scale-100'
                }`}
                style={{
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}
              />
            </button>
          </div>
        );

      case 'date':
        return (
          <input
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={inputClasses}
            required={required}
          />
        );

      case 'button-select':
        return (
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
            {options?.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onChange(option)}
                className={`px-4 py-3 text-center border-2 transition-all font-light ${
                  value === option
                    ? 'border-[#D89E28] bg-[#D89E28]/10 text-[#2d2d2d]'
                    : 'border-[#E5E5E5] bg-white text-[#2d2d2d] hover:border-[#D89E28]/50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      {type !== 'checkbox' && (
        <label className="block text-sm font-light text-[#2d2d2d] uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      <div className={type === 'checkbox' ? 'p-4 bg-white border-2 border-[#E5E5E5]' : ''}>
        {renderField()}
      </div>
      {helpText && !error && (
        <p className="text-xs text-[#666666] italic font-light">{helpText}</p>
      )}
      {error && <p className="text-sm text-red-400 font-light">{error}</p>}
    </div>
  );
}
