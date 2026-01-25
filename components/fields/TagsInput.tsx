'use client';

import { useState, KeyboardEvent } from 'react';

interface TagsInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
}

export default function TagsInput({
  value,
  onChange,
  suggestions = [],
  placeholder,
}: TagsInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Filter out already selected suggestions and limit to 25
  const availableSuggestions = suggestions.filter(
    (suggestion) => !value.includes(suggestion)
  ).slice(0, 25);

  const filteredSuggestions = inputValue
    ? availableSuggestions.filter((suggestion) =>
        suggestion.toLowerCase().includes(inputValue.toLowerCase())
      )
    : availableSuggestions;

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !value.includes(trimmedTag)) {
      onChange([...value, trimmedTag]);
    }
    setInputValue('');
    setShowSuggestions(false);
  };

  const removeTag = (indexToRemove: number) => {
    onChange(value.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeTag(value.length - 1);
    }
  };

  return (
    <div className="relative">
      <div className="min-h-[48px] w-full px-4 py-2 border-2 border-[#E5E5E5] focus-within:border-[#D89E28] transition-colors bg-white">
        <div className="flex flex-wrap gap-2 mb-2">
          {value.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 text-sm bg-[#D89E28]/10 text-[#2d2d2d] border border-[#D89E28]/50 font-light"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(index)}
                className="ml-2 text-[#2d2d2d] hover:text-[#D89E28] transition-colors"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={value.length === 0 ? placeholder : ''}
          className="w-full border-none outline-none text-[#2d2d2d] placeholder-[#999999] bg-transparent font-light"
        />
      </div>

      {/* Quick select suggestions - always visible */}
      {availableSuggestions.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-light text-[#666666] uppercase tracking-wide mb-2" style={{ letterSpacing: '0.05em' }}>
            Quick Select (click to add):
          </p>
          <div className="flex flex-wrap gap-2">
            {availableSuggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => addTag(suggestion)}
                className="px-3 py-1.5 text-sm border-2 border-[#E5E5E5] bg-white text-[#2d2d2d] hover:border-[#D89E28] hover:bg-[#D89E28]/10 transition-all font-light"
              >
                + {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-2 text-xs text-[#666666] font-light italic">
        Type and press Enter or Comma to add custom tags
      </p>
    </div>
  );
}
