/**
 * @fileoverview Authentication layout - shared UI for auth pages
 * Provides common styling and structure for login, register, forgot password
 */

import { Link, Outlet } from "react-router";

/**
 * Authentication layout component
 * Wraps auth pages with consistent styling and navigation
 */
export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="flex min-h-screen">
        {/* Left side - Branding */}
        <div className="hidden lg:flex lg:w-1/2 bg-blue-600 items-center justify-center p-12">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-6">
              Welcome to React Router Demo
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Comprehensive routing examples with authentication flow
            </p>
            <div className="space-y-4 text-left">
              <div className="flex items-center">
                <span className="text-blue-200 mr-3">✓</span>
                <span>Secure authentication system</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-200 mr-3">✓</span>
                <span>Protected route examples</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-200 mr-3">✓</span>
                <span>Professional UI components</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Auth forms */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Navigation back to home */}
            <div className="mb-8">
              <Link 
                to="/" 
                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
              >
                ← Back to Home
              </Link>
            </div>

            {/* Auth form content */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <Outlet />
            </div>

            {/* Footer links */}
            <div className="mt-6 text-center text-sm text-gray-600">
              <p>
                Need help?{" "}
                <Link to="/contact" className="text-blue-600 hover:underline">
                  Contact Support
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}