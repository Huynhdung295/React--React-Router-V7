/**
 * @fileoverview Home page component - main landing page
 */

import { useState } from "react";
import { Link } from "react-router";
import { AuthGuard } from "~/components/AuthGuard";
import { AuthStatus } from "~/components/AuthStatus";
import { useAuth } from "~/contexts/AuthContext";

interface LoaderData {
  message: string;
  timestamp: string;
}

/**
 * Home page loader - can fetch initial data
 */
export async function loader() {
  return {
    message: "React Router v7",
    timestamp: new Date().toISOString(),
  };
}

/**
 * Home page component with navigation to all demo routes
 */
export default function Home({ loaderData }: { loaderData: LoaderData }) {
  const [activeTab, setActiveTab] = useState<"routes" | "auth">("routes");
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {/* Header with Auth Status */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">React Router v7</h1>
            </div>
            <AuthStatus />
          </div>
        </div>
      </header>

      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {loaderData.message}
            </h1>
            <p className="text-lg text-gray-600">
              Comprehensive routing examples with all React Router v7 patterns
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: {new Date(loaderData.timestamp).toLocaleString()}
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-sm border">
              <button
                onClick={() => setActiveTab("routes")}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === "routes"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Route Examples
              </button>
              <button
                onClick={() => setActiveTab("auth")}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === "auth"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Auth Demo
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "routes" && <RouteExamples />}
          {activeTab === "auth" && <AuthDemo />}

          <footer className="text-center mt-12 text-gray-500">
            <p>Built with React Router v7</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

function RouteExamples() {
  return (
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
  );
}

function AuthDemo() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Auth Status Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-green-600">Authentication Status</h2>
        <div className="flex items-center space-x-4">
          <div className={`w-3 h-3 rounded-full ${isAuthenticated ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="font-medium">
            {isAuthenticated ? `Logged in as ${user?.name}` : 'Not authenticated'}
          </span>
        </div>
        {isAuthenticated && user && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Email:</span> {user.email}
              </div>
              <div>
                <span className="font-medium">Role:</span> 
                <span className={`ml-1 px-2 py-1 rounded text-xs ${
                  user.role === 'admin' ? 'bg-red-100 text-red-800' :
                  user.role === 'moderator' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Protected Content Examples */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Public Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-blue-600">Public Content</h3>
          <p className="text-gray-600 mb-4">This content is always visible to everyone.</p>
          <div className="space-y-2">
            <Link to="/about" className="block text-blue-500 hover:underline">
              About Page
            </Link>
            <Link to="/contact" className="block text-blue-500 hover:underline">
              Contact Page
            </Link>
          </div>
        </div>

        {/* Protected Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-purple-600">Protected Content</h3>
          <AuthGuard>
            <p className="text-gray-600 mb-4">This content requires authentication.</p>
            <div className="space-y-2">
              <Link to="/dashboard" className="block text-blue-500 hover:underline">
                Dashboard
              </Link>
              <Link to="/users" className="block text-blue-500 hover:underline">
                User Management
              </Link>
            </div>
          </AuthGuard>
        </div>

        {/* Admin Only Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-red-600">Admin Only</h3>
          <AuthGuard requireRole="admin">
            <p className="text-gray-600 mb-4">This content requires admin role.</p>
            <div className="space-y-2">
              <Link to="/admin" className="block text-blue-500 hover:underline">
                Admin Dashboard
              </Link>
              <Link to="/admin/users" className="block text-blue-500 hover:underline">
                Admin Users
              </Link>
            </div>
          </AuthGuard>
        </div>

        {/* Demo Credentials */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-600">Demo Credentials</h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-blue-50 rounded">
              <div className="font-medium text-blue-900">Admin Account</div>
              <div className="text-blue-700">admin@example.com / admin123</div>
            </div>
            <div className="p-3 bg-green-50 rounded">
              <div className="font-medium text-green-900">User Account</div>
              <div className="text-green-700">user@example.com / user123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}