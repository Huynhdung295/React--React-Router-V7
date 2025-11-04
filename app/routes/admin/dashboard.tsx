/**
 * @fileoverview Admin dashboard - demonstrates prefix route grouping
 */

import { Link } from "react-router";
import { AuthGuard } from "~/components/AuthGuard";

// Inline types

export async function loader() {
  // Simulate admin data fetch
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return {
    stats: {
      totalUsers: 1234,
      totalProducts: 567,
      totalOrders: 890,
      revenue: 123456,
    },
    recentActivity: [
      { id: 1, action: "New user registered", time: "5 minutes ago" },
      { id: 2, action: "Product updated", time: "10 minutes ago" },
      { id: 3, action: "Order completed", time: "15 minutes ago" },
    ],
  };
}

export default function AdminDashboard({ loaderData }: { loaderData: any }) {
  const { stats, recentActivity } = loaderData;

  return (
    <AuthGuard requireRole="admin">
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Manage your application from here</p>
            </div>
            
            <nav className="flex space-x-6">
              <Link to="/admin" className="text-blue-600 font-medium">
                Dashboard
              </Link>
              <Link to="/admin/users" className="text-gray-600 hover:text-gray-900">
                Users
              </Link>
              <Link to="/admin/products" className="text-gray-600 hover:text-gray-900">
                Products
              </Link>
              <Link to="/admin/orders" className="text-gray-600 hover:text-gray-900">
                Orders
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Prefix route explanation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">
            Prefix Route Demo
          </h2>
          <p className="text-blue-800 text-sm mb-2">
            This admin section uses prefix routes for clean organization:
          </p>
          <code className="text-blue-800 text-sm bg-blue-100 px-2 py-1 rounded">
            ...prefix("admin", [routes...])
          </code>
          <p className="text-blue-800 text-sm mt-2">
            All routes in this section automatically get the <code>/admin</code> prefix 
            without creating additional UI nesting.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="text-3xl mr-4">👥</div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="text-3xl mr-4">📦</div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalProducts.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="text-3xl mr-4">🛒</div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalOrders.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="text-3xl mr-4">💰</div>
              <div>
                <p className="text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-2xl font-bold text-gray-900">${stats.revenue.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Quick actions */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/admin/users"
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="text-2xl mr-3">👥</div>
                <div>
                  <p className="font-medium text-gray-900">Manage Users</p>
                  <p className="text-sm text-gray-500">View and edit user accounts</p>
                </div>
              </Link>

              <Link
                to="/admin/products"
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="text-2xl mr-3">📦</div>
                <div>
                  <p className="font-medium text-gray-900">Manage Products</p>
                  <p className="text-sm text-gray-500">Add and update products</p>
                </div>
              </Link>

              <Link
                to="/admin/orders"
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="text-2xl mr-3">🛒</div>
                <div>
                  <p className="font-medium text-gray-900">Manage Orders</p>
                  <p className="text-sm text-gray-500">Process and track orders</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity: any) => (
                <div key={activity.id} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Back to main site */}
        <div className="mt-8 pt-6 border-t">
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
            ← Back to Main Site
          </Link>
        </div>
      </div>
    </div>
    </AuthGuard>
  );
}