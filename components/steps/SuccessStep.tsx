interface SuccessStepProps {
  slug: string;
  propertyType: string;
  category: string;
}

export default function SuccessStep({
  slug,
  propertyType,
  category,
}: SuccessStepProps) {
  return (
    <div className="text-center space-y-6">
      <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
        <svg
          className="w-12 h-12 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <div>
        <h2 className="text-3xl font-medium text-gray-900 mb-2">
          Property Submitted Successfully!
        </h2>
        <p className="text-gray-600">
          Thank you for listing your property with us
        </p>
      </div>

      <div className="bg-indigo-50 rounded-lg p-6 space-y-3">
        <div>
          <p className="text-sm text-gray-600">Your Property Slug</p>
          <p className="text-lg font-medium text-indigo-600">{slug}</p>
        </div>
        <div className="text-sm text-gray-600">
          <p className="capitalize">
            {category} - {propertyType}
          </p>
        </div>
      </div>
      <div className="bg-gray-50 rounded-lg p-6 text-left space-y-3">
        <h3 className="font-medium text-gray-900">What happens next?</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start">
            <span className="text-indigo-600 mr-2">✓</span>
            <span>Our team will review your property details</span>
          </li>
          <li className="flex items-start">
            <span className="text-indigo-600 mr-2">✓</span>
            <span>We'll verify the information and photos</span>
          </li>
          <li className="flex items-start">
            <span className="text-indigo-600 mr-2">✓</span>
            <span>Your property will be listed on our platform</span>
          </li>
          <li className="flex items-start">
            <span className="text-indigo-600 mr-2">✓</span>
            <span>You'll receive updates via SMS and email</span>
          </li>
        </ul>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="bg-indigo-600 text-white py-3 px-8 rounded-lg hover:bg-indigo-700 transition font-medium"
      >
        List Another Property
      </button>
    </div>
  );
}
