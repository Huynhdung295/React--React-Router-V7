/**
 * @fileoverview Protected layout - authentication guard for protected routes
 * All nested routes require authentication
 */

import { Outlet, Link } from "react-router";
import { AuthGuard } from "~/components/AuthGuard";
import { AuthStatus } from "~/components/AuthStatus";



/**
 * Protected layout component
 * Provides common navigation and user context for protected pages
 */
export default function ProtectedLayout() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        {/* Top Navigation */}
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo and main nav */}
              <div className="flex items-center space-x-8">
                <div className="shrink-0">
                  <Link to="/" className="text-xl font-bold text-gray-900">
                    React Router Demo
                  </Link>
                </div>
                
                <div className="hidden md:flex space-x-6">
                  <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                    Dashboard
                  </Link>
                  <Link to="/users" className="text-gray-700 hover:text-blue-600 font-medium">
                    Users
                  </Link>
                  <Link to="/products" className="text-gray-700 hover:text-blue-600 font-medium">
                    Products
                  </Link>
                  <Link to="/teams" className="text-gray-700 hover:text-blue-600 font-medium">
                    Teams
                  </Link>
                </div>
              </div>

              {/* User menu */}
              <AuthStatus />
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-12">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500">
                © 2025 React Router Demo. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <Link to="/about" className="text-sm text-gray-500 hover:text-gray-700">
                  About
                </Link>
                <Link to="/contact" className="text-sm text-gray-500 hover:text-gray-700">
                  Contact
                </Link>
                <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
                  Home
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </AuthGuard>
  );
}