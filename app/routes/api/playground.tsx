/**
 * @fileoverview API playground page
 */

import { Link } from "react-router";

export default function ApiPlayground() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">API Playground</h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Test our API endpoints directly from your browser.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Request</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Method
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option>GET</option>
                    <option>POST</option>
                    <option>PUT</option>
                    <option>DELETE</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Endpoint
                  </label>
                  <input
                    type="text"
                    defaultValue="/api/users"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Request Body
                  </label>
                  <textarea
                    rows={6}
                    placeholder='{"name": "John Doe", "email": "john@example.com"}'
                    className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                  />
                </div>
                
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                  Send Request
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Response</h2>
              <div className="bg-gray-100 rounded-lg p-4 h-64 overflow-auto">
                <pre className="text-sm text-gray-700">
{`{
  "status": "success",
  "data": {
    "users": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com"
      },
      {
        "id": 2,
        "name": "Jane Smith", 
        "email": "jane@example.com"
      }
    ]
  }
}`}
                </pre>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t flex justify-between">
            <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
              ← Back to Home
            </Link>
            <div className="space-x-4">
              <Link to="/api/docs" className="text-blue-600 hover:text-blue-800">
                API Docs
              </Link>
              <Link to="/api/status" className="text-blue-600 hover:text-blue-800">
                API Status
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}