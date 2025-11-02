/**
 * @fileoverview File explorer layout - demonstrates splat routes (*)
 */

import { Link, Outlet, useLocation } from "react-router";

export default function FilesLayout() {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  
  // Remove 'files' from the beginning to get the file path
  const filePath = pathSegments.slice(1).join('/');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">File Explorer</h1>
              <p className="text-gray-600">Browse and manage your files</p>
            </div>
            
            <div className="flex space-x-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                Upload File
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
                New Folder
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb navigation */}
        <nav className="flex mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/files" className="text-blue-600 hover:text-blue-800 font-medium">
                📁 Root
              </Link>
            </li>
            {filePath && filePath.split('/').map((segment, index, array) => {
              const path = `/files/${array.slice(0, index + 1).join('/')}`;
              const isLast = index === array.length - 1;
              
              return (
                <li key={index} className="flex items-center">
                  <span className="text-gray-400 mx-2">/</span>
                  {isLast ? (
                    <span className="text-gray-900 font-medium">{segment}</span>
                  ) : (
                    <Link to={path} className="text-blue-600 hover:text-blue-800">
                      {segment}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Current path info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-medium text-blue-900 mb-2">Splat Route Demo</h3>
          <p className="text-blue-800 text-sm">
            Current path: <code className="bg-blue-100 px-2 py-1 rounded">{location.pathname}</code>
          </p>
          <p className="text-blue-800 text-sm mt-1">
            File path captured: <code className="bg-blue-100 px-2 py-1 rounded">{filePath || "(root)"}</code>
          </p>
        </div>

        <Outlet />
      </div>

      {/* Back to home */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}