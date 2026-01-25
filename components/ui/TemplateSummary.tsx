'use client';

interface TemplateSummaryProps {
  category: string;
  propertyType: string;
  transactionType: string;
  totalFields: number;
}

export default function TemplateSummary({
  category,
  propertyType,
  transactionType,
  totalFields,
}: TemplateSummaryProps) {
  const formatText = (text: string) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <div className="bg-white/10 rounded-lg p-4 border border-white/20 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-light text-white mb-1">Property Template</h3>
          <p className="text-lg font-light text-white">
            {formatText(category)} {formatText(propertyType)} - {formatText(transactionType)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-white/70">Total Fields</p>
          <p className="text-2xl font-light text-[#D89E28]">{totalFields}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center text-xs text-white/70">
        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        Your progress is automatically saved
      </div>
    </div>
  );
}
