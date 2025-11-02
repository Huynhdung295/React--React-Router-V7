/**
 * @fileoverview Protected layout - authentication guard for protected routes
 * All nested routes require authentication
 */

import { Outlet, redirect } from "react-router";
import type { Route } from "./+types/ProtectedLayout";

/**
 * Authentication check loader
 * Redirects to login if user is not authenticated
 */
export async function loader({ request }: Route.LoaderArgs) {
  // In real app, check session/token from cookies or headers
  const isAuthenticated = checkAuthStatus(request);
  
  if (!isAuthenticated) {
    const url = new URL(request.url);
    // Redirect to login with return URL
    throw redirect(`/login?returnTo=${encodeURIComponent(url.pathname)}`);
  }

  return {
    user: {
      id: "1",
      name: "Demo User",
      email: "demo@example.com",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
    },
  };
}

/**
 * Mock authentication check
 * In real app, this would validate JWT token or session
 */
function checkAuthStatus(request: Request): boolean {
  // For demo purposes, always return true
  // In real app: check cookies, headers, or session storage
  return true;
}

/**
 * Protected layout component
 * Provides common navigation and user context for protected pages
 */
export default function ProtectedLayout({ loaderData }: Route.ComponentProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and main nav */}
            <div className="flex items-center space-x-8">
              <div className="shrink-0">
                <h1 className="text-xl font-bold text-gray-900">
                  React Router Demo
                </h1>
              </div>
              
              <div className="hidden md:flex space-x-6">
                <a href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  Dashboard
                </a>
                <a href="/users" className="text-gray-700 hover:text-blue-600 font-medium">
                  Users
                </a>
                <a href="/products" className="text-gray-700 hover:text-blue-600 font-medium">
                  Products
                </a>
                <a href="/teams" className="text-gray-700 hover:text-blue-600 font-medium">
                  Teams
                </a>
              </div>
            </div>

            {/* User menu */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3">
                <img
                  src={loaderData.user.avatar}
                  alt={loaderData.user.name}
                  className="w-8 h-8 rounded-full"
                />
                <div className="text-sm">
                  <p className="font-medium text-gray-900">{loaderData.user.name}</p>
                  <p className="text-gray-500">{loaderData.user.email}</p>
                </div>
              </div>
              
              <button className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-12" />
                </svg>
              </button>
            </div>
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
              <a href="/about" className="text-sm text-gray-500 hover:text-gray-700">
                About
              </a>
              <a href="/contact" className="text-sm text-gray-500 hover:text-gray-700">
                Contact
              </a>
              <a href="/" className="text-sm text-gray-500 hover:text-gray-700">
                Home
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}