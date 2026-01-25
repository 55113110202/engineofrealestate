'use client';

import { useState } from 'react';

export default function RegenerateSEOPage() {
  const [propertyId, setPropertyId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleRegenerate = async () => {
    if (!propertyId.trim()) {
      alert('Please enter a property ID');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/regenerate-seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: propertyId.trim() }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error: any) {
      setResult({ success: false, error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-light mb-8">Regenerate SEO Data</h1>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <label className="block mb-2 font-light">Property ID</label>
          <input
            type="text"
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            placeholder="Enter property document ID"
            className="w-full px-4 py-2 border rounded-lg mb-4"
          />
          
          <button
            onClick={handleRegenerate}
            disabled={loading}
            className="w-full bg-[#D89E28] text-white py-3 rounded-lg font-light hover:bg-[#C28E23] disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Regenerate SEO'}
          </button>
        </div>

        {result && (
          <div className={`mt-6 p-6 rounded-lg ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <h2 className="font-light mb-2">{result.success ? '✅ Success' : '❌ Error'}</h2>
            <p className="mb-4">{result.message || result.error}</p>
            
            {result.seoData && (
              <div className="bg-white p-4 rounded border">
                <h3 className="font-light mb-2">Generated SEO Data:</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Slug:</strong> {result.seoData.slug}</p>
                  <p><strong>Meta Title:</strong> {result.seoData.meta_title}</p>
                  <p><strong>Meta Description:</strong> {result.seoData.meta_description}</p>
                  <p><strong>Keywords:</strong> {result.seoData.meta_keywords}</p>
                  <p><strong>OG Image:</strong> {result.seoData.og_image}</p>
                  <p><strong>Canonical URL:</strong> {result.seoData.canonical_url}</p>
                </div>
              </div>
            )}
            
            {result.details && (
              <pre className="mt-4 p-4 bg-gray-100 rounded text-xs overflow-auto">
                {result.details}
              </pre>
            )}
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-light mb-2">📝 Instructions:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Go to your Appwrite console</li>
            <li>Open the PROPERTY_LISTINGS collection</li>
            <li>Copy the document ID of the property</li>
            <li>Paste it above and click "Regenerate SEO"</li>
            <li>Repeat for all 4 properties</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
