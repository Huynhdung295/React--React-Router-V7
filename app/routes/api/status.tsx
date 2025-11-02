/**
 * @fileoverview API status page
 */

import { Link } from "react-router";
// Inline types

export async function loader({ request }: { request: Request }) {
  // Simulate checking API status
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return {
    status: "operational",
    uptime: "99.9%",
    responseTime: "45ms",
    services: [
      { name: "Authentication API", status: "operational", responseTime: "32ms" },
      { name: "User Management API", status: "operational", responseTime: "28ms" },
      { name: "Product API", status: "operational", responseTime: "41ms" },
      { name: "Order Processing API", status: "degraded", responseTime: "156ms" },
      { name: "File Storage API", status: "operational", responseTime: "67ms" },
    ],
  };
}

export default function ApiStatus({ loaderData }: { loaderData: any }) {
  const { status, uptime, responseTime, services } = loaderData;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-600 bg-green-100";
      case "degraded":
        return "text-yellow-600 bg-yellow-100";
      case "down":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">API Status</h1>
          
          {/* Overall status */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-green-900">All Systems Operational</h2>
                <p className="text-green-700">Our APIs are running smoothly</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">{uptime}</div>
                <div className="text-sm text-green-600">Uptime</div>
              </div>
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{responseTime}</div>
              <div className="text-sm text-gray-600">Avg Response Time</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-gray-900">5</div>
              <div className="text-sm text-gray-600">Active Services</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-600">Incidents Today</div>
            </div>
          </div>

          {/* Service status */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Service Status</h2>
            <div className="space-y-3">
              {services.map((service: any) => (
                <div key={service.name} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      service.status === "operational" ? "bg-green-400" :
                      service.status === "degraded" ? "bg-yellow-400" : "bg-red-400"
                    }`}></div>
                    <span className="font-medium text-gray-900">{service.name}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{service.responseTime}</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(service.status)}`}>
                      {service.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Incident history */}
          <div className="mt-8 pt-6 border-t">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Incidents</h2>
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">✅</div>
              <p>No incidents in the past 30 days</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t flex justify-between">
            <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
              ← Back to Home
            </Link>
            <div className="space-x-4">
              <Link to="/api/docs" className="text-blue-600 hover:text-blue-800">
                API Docs
              </Link>
              <Link to="/api/playground" className="text-blue-600 hover:text-blue-800">
                API Playground
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}