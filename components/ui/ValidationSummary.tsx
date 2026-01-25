'use client';

interface ValidationSummaryProps {
  errors: Record<string, string>;
  onFieldClick: (fieldKey: string) => void;
}

export default function ValidationSummary({ errors, onFieldClick }: ValidationSummaryProps) {
  const errorCount = Object.keys(errors).length;

  if (errorCount === 0) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
      <div className="flex items-start">
        <svg className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
        <div className="flex-1">
          <h3 className="text-sm font-light text-red-800 mb-2">
            {errorCount} {errorCount === 1 ? 'field needs' : 'fields need'} your attention
          </h3>
          <ul className="space-y-1">
            {Object.entries(errors).map(([fieldKey, error]) => (
              <li key={fieldKey}>
                <button
                  type="button"
                  onClick={() => onFieldClick(fieldKey)}
                  className="text-sm text-red-700 hover:text-red-900 underline text-left"
                >
                  {error}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
