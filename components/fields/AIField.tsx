'use client';

import { useState } from 'react';
import DynamicField from './DynamicField';

interface AIFieldProps {
  fieldKey: string;
  value: any;
  onChange: (value: any) => void;
  error?: string;
  propertyData: Record<string, any>;
  aiType?: 'title' | 'description';
}

export default function AIField({
  fieldKey,
  value,
  onChange,
  error,
  propertyData,
  aiType,
}: AIFieldProps) {
  const [generating, setGenerating] = useState(false);

  const handleAIGenerate = async () => {
    setGenerating(true);
    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyData,
          type: aiType,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onChange(data.content);
      } else {
        alert('Failed to generate content: ' + data.error);
      }
    } catch (error) {
      console.error('AI Generation Error:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-2">
      <DynamicField
        fieldKey={fieldKey}
        value={value}
        onChange={onChange}
        error={error}
      />
      {aiType && (
        <button
          type="button"
          onClick={handleAIGenerate}
          disabled={generating}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-lg transition-all shadow-md hover:shadow-lg disabled:cursor-not-allowed"
        >
          <svg
            className={`w-5 h-5 ${generating ? 'animate-spin' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {generating ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            )}
          </svg>
          <span>{generating ? 'Generating...' : `✨ Generate with AI`}</span>
        </button>
      )}
    </div>
  );
}
