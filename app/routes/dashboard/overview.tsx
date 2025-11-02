/**
 * @fileoverview Dashboard overview page - main dashboard content
 */

// Inline types

/**
 * Dashboard overview loader
 */
export async function loader({ request }: { request: Request }) {
  // Simulate fetching dashboard data
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return {
    stats: {
      totalUsers: 1234,
      totalOrders: 567,
      revenue: 89012,
      growth: 12.5,
    },
    recentActivity: [
      { id: 1, action: "New user registered", time: "2 minutes ago", type: "user" },
      { id: 2, action: "Order #1234 completed", time: "5 minutes ago", type: "order" },
      { id: 3, action: "Product updated", time: "10 minutes ago", type: "product" },
      { id: 4, action: "Payment received", time: "15 minutes ago", type: "payment" },
    ],
  };
}

/**
 * Dashboard overview component
 */
export default function DashboardOverview({ loaderData }: { loaderData: any }) {
  const { stats, recentActivity } = loaderData;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your business.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="text-2xl mr-3">👥</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📦</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalOrders.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="text-2xl mr-3">💰</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${stats.revenue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📈</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Growth</p>
              <p className="text-2xl font-bold text-green-600">+{stats.growth}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentActivity.map((activity: any) => (
              <div key={activity.id} className="flex items-center">
                <div className="text-lg mr-3">
                  {activity.type === "user" && "👤"}
                  {activity.type === "order" && "📦"}
                  {activity.type === "product" && "🛍️"}
                  {activity.type === "payment" && "💳"}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="text-2xl mb-2">➕</div>
            <p className="text-sm font-medium">Add User</p>
          </button>
          <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="text-2xl mb-2">📊</div>
            <p className="text-sm font-medium">View Reports</p>
          </button>
          <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="text-2xl mb-2">⚙️</div>
            <p className="text-sm font-medium">Settings</p>
          </button>
          <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="text-2xl mb-2">💬</div>
            <p className="text-sm font-medium">Support</p>
          </button>
        </div>
      </div>
    </div>
  );
}