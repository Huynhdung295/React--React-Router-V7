/**
 * @fileoverview Home page component - main landing page
 */

import { Link } from "react-router";

interface LoaderData {
  message: string;
  timestamp: string;
}

/**
 * Home page loader - can fetch initial data
 */
export async function loader({ request }: { request: Request }) {
  return {
    message: "Welcome to React Router v7 Demo",
    timestamp: new Date().toISOString(),
  };
}

/**
 * Home page component with navigation to all demo routes
 */
export default function Home({ loaderData }: { loaderData: LoaderData }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {loaderData.message}
          </h1>
          <p className="text-lg text-gray-600">
            Comprehensive routing examples with all React Router v7 patterns
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Last updated: {new Date(loaderData.timestamp).toLocaleString()}
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Basic Routes */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-blue-600">Basic Routes</h2>
            <div className="space-y-2">
              <Link to="/about" className="block text-blue-500 hover:underline">
                About Page
              </Link>
              <Link to="/contact" className="block text-blue-500 hover:underline">
                Contact Page
              </Link>
            </div>
          </div>

          {/* Authentication */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-600">Authentication</h2>
            <div className="space-y-2">
              <Link to="/login" className="block text-blue-500 hover:underline">
                Login
              </Link>
              <Link to="/register" className="block text-blue-500 hover:underline">
                Register
              </Link>
              <Link to="/forgot-password" className="block text-blue-500 hover:underline">
                Forgot Password
              </Link>
            </div>
          </div>

          {/* Protected Routes */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-purple-600">Protected Routes</h2>
            <div className="space-y-2">
              <Link to="/dashboard" className="block text-blue-500 hover:underline">
                Dashboard
              </Link>
              <Link to="/users" className="block text-blue-500 hover:underline">
                User Management
              </Link>
            </div>
          </div>

          {/* Dynamic Routes */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-orange-600">Dynamic Routes</h2>
            <div className="space-y-2">
              <Link to="/products" className="block text-blue-500 hover:underline">
                Products
              </Link>
              <Link to="/vi/products" className="block text-blue-500 hover:underline">
                Products (Vietnamese)
              </Link>
              <Link to="/blog" className="block text-blue-500 hover:underline">
                Blog
              </Link>
            </div>
          </div>

          {/* Admin Routes */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-red-600">Admin Section</h2>
            <div className="space-y-2">
              <Link to="/admin" className="block text-blue-500 hover:underline">
                Admin Dashboard
              </Link>
              <Link to="/admin/users" className="block text-blue-500 hover:underline">
                Admin Users
              </Link>
              <Link to="/admin/products" className="block text-blue-500 hover:underline">
                Admin Products
              </Link>
            </div>
          </div>

          {/* Complex Routes */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-indigo-600">Complex Examples</h2>
            <div className="space-y-2">
              <Link to="/teams" className="block text-blue-500 hover:underline">
                Teams
              </Link>
              <Link to="/files" className="block text-blue-500 hover:underline">
                File Explorer
              </Link>
              <Link to="/api/docs" className="block text-blue-500 hover:underline">
                API Docs
              </Link>
            </div>
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-500">
          <p>Built with React Router v7 - All routing patterns demonstrated</p>
        </footer>
      </div>
    </div>
  );
}