/**
 * @fileoverview Marketing layout - shared layout for marketing pages
 * Demonstrates layout without URL nesting
 */

import { Link, Outlet } from "react-router";

export default function MarketingLayout() {
  return (
    <div className="min-h-screen bg-white">
      {/* Marketing Header */}
      <header className="bg-linear-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-2xl font-bold">
                React Router Demo
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link to="/features" className="hover:text-blue-200 transition-colors">
                  Features
                </Link>
                <Link to="/pricing" className="hover:text-blue-200 transition-colors">
                  Pricing
                </Link>
                <Link to="/testimonials" className="hover:text-blue-200 transition-colors">
                  Testimonials
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link 
                to="/login" 
                className="text-white hover:text-blue-200 transition-colors"
              >
                Sign In
              </Link>
              <Link 
                to="/register" 
                className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Marketing Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-300">
                <li><Link to="/features" className="hover:text-white">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link to="/api/docs" className="hover:text-white">API Docs</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-300">
                <li><Link to="/about" className="hover:text-white">About</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link to="/company/history" className="hover:text-white">History</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-300">
                <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
                <li><Link to="/testimonials" className="hover:text-white">Testimonials</Link></li>
                <li><Link to="/api/docs" className="hover:text-white">Documentation</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-300">
                <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 React Router Demo. All rights reserved.</p>
            <p className="mt-2 text-sm">
              Built with React Router v7 - Demonstrating layout without URL nesting
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}