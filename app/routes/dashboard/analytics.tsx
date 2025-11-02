/**
 * @fileoverview Dashboard analytics page with charts and metrics
 */

// Inline types

/**
 * Analytics data loader
 */
export async function loader({ request }: { request: Request }) {
  // Simulate fetching analytics data
  await new Promise(resolve => setTimeout(resolve, 200));
  
  return {
    metrics: {
      pageViews: 45678,
      uniqueVisitors: 12345,
      bounceRate: 34.5,
      avgSessionDuration: "3m 45s",
    },
    chartData: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      visitors: [1200, 1900, 3000, 5000, 4200, 6800],
      pageViews: [2400, 3800, 6000, 10000, 8400, 13600],
    },
    topPages: [
      { path: "/", views: 12500, percentage: 27.3 },
      { path: "/products", views: 8900, percentage: 19.5 },
      { path: "/about", views: 5600, percentage: 12.3 },
      { path: "/contact", views: 3400, percentage: 7.4 },
      { path: "/blog", views: 2800, percentage: 6.1 },
    ],
  };
}

/**
 * Analytics page component
 */
export default function DashboardAnalytics({ loaderData }: { loaderData: any }) {
  const { metrics, chartData, topPages } = loaderData;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600">Track your website performance and user behavior.</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Page Views</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.pageViews.toLocaleString()}</p>
            </div>
            <div className="text-2xl">👁️</div>
          </div>
          <div className="mt-2">
            <span className="text-green-600 text-sm font-medium">+12.5%</span>
            <span className="text-gray-500 text-sm"> from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Unique Visitors</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.uniqueVisitors.toLocaleString()}</p>
            </div>
            <div className="text-2xl">👥</div>
          </div>
          <div className="mt-2">
            <span className="text-green-600 text-sm font-medium">+8.2%</span>
            <span className="text-gray-500 text-sm"> from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Bounce Rate</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.bounceRate}%</p>
            </div>
            <div className="text-2xl">⚡</div>
          </div>
          <div className="mt-2">
            <span className="text-red-600 text-sm font-medium">+2.1%</span>
            <span className="text-gray-500 text-sm"> from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Session</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.avgSessionDuration}</p>
            </div>
            <div className="text-2xl">⏱️</div>
          </div>
          <div className="mt-2">
            <span className="text-green-600 text-sm font-medium">+15.3%</span>
            <span className="text-gray-500 text-sm"> from last month</span>
          </div>
        </div>
      </div>

      {/* Chart placeholder */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Traffic Overview</h2>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-gray-500">Chart visualization would go here</p>
            <p className="text-sm text-gray-400 mt-1">
              Data: {chartData.visitors.join(", ")} visitors
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Top pages */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Top Pages</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topPages.map((page: any, index: number) => (
                <div key={page.path} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-500 w-6">
                      {index + 1}.
                    </span>
                    <span className="text-sm font-medium text-gray-900 ml-2">
                      {page.path}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {page.views.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">{page.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Traffic sources */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Traffic Sources</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-lg mr-3">🔍</div>
                  <span className="text-sm font-medium text-gray-900">Organic Search</span>
                </div>
                <span className="text-sm font-medium text-gray-900">45.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-lg mr-3">🔗</div>
                  <span className="text-sm font-medium text-gray-900">Direct</span>
                </div>
                <span className="text-sm font-medium text-gray-900">32.1%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-lg mr-3">📱</div>
                  <span className="text-sm font-medium text-gray-900">Social Media</span>
                </div>
                <span className="text-sm font-medium text-gray-900">15.7%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-lg mr-3">📧</div>
                  <span className="text-sm font-medium text-gray-900">Email</span>
                </div>
                <span className="text-sm font-medium text-gray-900">7.0%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}