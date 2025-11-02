/**
 * @fileoverview API documentation page
 */

import { Link } from "react-router";

export default function ApiDocs() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">API Documentation</h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-8">
              Welcome to our API documentation. This page demonstrates how to organize 
              API-related routes without creating unnecessary nesting.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Endpoints</h2>
            
            <div className="space-y-6">
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">GET /api/users</h3>
                <p className="text-gray-600 mb-2">Retrieve a list of all users</p>
                <div className="bg-gray-100 rounded p-2">
                  <code className="text-sm">curl -X GET /api/users</code>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">POST /api/users</h3>
                <p className="text-gray-600 mb-2">Create a new user</p>
                <div className="bg-gray-100 rounded p-2">
                  <code className="text-sm">{`curl -X POST /api/users -d '{"name": "John"}'`}</code>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">GET /api/products</h3>
                <p className="text-gray-600 mb-2">Retrieve product catalog</p>
                <div className="bg-gray-100 rounded p-2">
                  <code className="text-sm">curl -X GET /api/products</code>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t flex justify-between">
            <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
              ← Back to Home
            </Link>
            <div className="space-x-4">
              <Link to="/api/playground" className="text-blue-600 hover:text-blue-800">
                API Playground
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