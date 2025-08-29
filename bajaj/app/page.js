'use client';

import { useState } from 'react';

export default function Home() {
  const [inputData, setInputData] = useState('[\"a\",\"1\",\"334\",\"4\",\"R\", \"$\"]');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const parsedData = JSON.parse(inputData);
      
      const res = await fetch('/api/bfhl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: parsedData }),
      });

      const result = await res.json();
      
      if (!res.ok) {
        throw new Error(result.error || 'API request failed');
      }
      
      setResponse(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTestExample = (example) => {
    setInputData(JSON.stringify(example));
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Bajaj Finserv Health Challenge
            </h1>
            <p className="text-gray-700 font-medium">
              REST API for data processing and analysis
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Test API</h2>
              
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 mb-3">
                  Quick Examples:
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleTestExample(["a","1","334","4","R", "$"])}
                    className="block w-full text-left px-4 py-3 text-sm bg-blue-100 hover:bg-blue-200 text-gray-900 rounded-md transition-colors font-medium border border-blue-200"
                  >
                    Example A: [&quot;a&quot;,&quot;1&quot;,&quot;334&quot;,&quot;4&quot;,&quot;R&quot;, &quot;$&quot;]
                  </button>
                  <button
                    onClick={() => handleTestExample(["2","a", "y", "4", "&", "-", "*", "5","92","b"])}
                    className="block w-full text-left px-4 py-3 text-sm bg-green-100 hover:bg-green-200 text-gray-900 rounded-md transition-colors font-medium border border-green-200"
                  >
                    Example B: [&quot;2&quot;,&quot;a&quot;, &quot;y&quot;, &quot;4&quot;, &quot;&amp;&quot;, &quot;-&quot;, &quot;*&quot;, &quot;5&quot;,&quot;92&quot;,&quot;b&quot;]
                  </button>
                  <button
                    onClick={() => handleTestExample(["A","ABcD","DOE"])}
                    className="block w-full text-left px-4 py-3 text-sm bg-purple-100 hover:bg-purple-200 text-gray-900 rounded-md transition-colors font-medium border border-purple-200"
                  >
                    Example C: [&quot;A&quot;,&quot;ABcD&quot;,&quot;DOE&quot;]
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">
                    Input Data (JSON Array):
                  </label>
                  <textarea
                    value={inputData}
                    onChange={(e) => setInputData(e.target.value)}
                    className="w-full p-4 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 font-mono text-sm"
                    rows={4}
                    placeholder='[&quot;a&quot;,&quot;1&quot;,&quot;334&quot;,&quot;4&quot;,&quot;R&quot;, &quot;$&quot;]'
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 px-6 rounded-md transition-colors shadow-md"
                >
                  {loading ? 'Processing...' : 'Submit to API'}
                </button>
              </form>

              {error && (
                <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-md">
                  <p className="text-red-800 font-bold">Error:</p>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              )}
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">API Response</h2>
              
              {response ? (
                <div className="bg-gray-900 p-4 rounded-md border-2 border-gray-300">
                  <pre className="text-sm text-green-400 overflow-auto font-mono">
                    {JSON.stringify(response, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="bg-gray-200 p-8 rounded-md text-center border-2 border-gray-300">
                  <p className="text-gray-800 font-medium">Submit a request to see the API response</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t-2 border-gray-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">API Documentation</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="font-bold text-gray-900 mb-3">Endpoint</h3>
                <code className="bg-gray-900 text-green-400 px-3 py-2 rounded text-sm font-mono block">
                  POST /api/bfhl
                </code>
                
                <h3 className="font-bold text-gray-900 mb-3 mt-6">Features</h3>
                <ul className="text-sm text-gray-800 space-y-2 font-medium">
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Separates odd and even numbers</li>
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Extracts and uppercases alphabets</li>
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Identifies special characters</li>
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Calculates sum of all numbers</li>
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Creates alternating caps concatenation</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h3 className="font-bold text-gray-900 mb-3">Response Fields</h3>
                <ul className="text-sm text-gray-800 space-y-2 font-medium">
                  <li><strong className="text-gray-900">is_success:</strong> Operation status</li>
                  <li><strong className="text-gray-900">user_id:</strong> harsh_kothari_003112004</li>
                  <li><strong className="text-gray-900">email:</strong> harsh.2022@vitstudent.ac.in</li>
                  <li><strong className="text-gray-900">roll_number:</strong> 22BCE3655</li>
                  <li><strong className="text-gray-900">odd_numbers:</strong> Array of odd numbers</li>
                  <li><strong className="text-gray-900">even_numbers:</strong> Array of even numbers</li>
                  <li><strong className="text-gray-900">alphabets:</strong> Uppercase alphabets</li>
                  <li><strong className="text-gray-900">special_characters:</strong> Non-alphanumeric chars</li>
                  <li><strong className="text-gray-900">sum:</strong> Sum as string</li>
                  <li><strong className="text-gray-900">concat_string:</strong> Alternating caps</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
