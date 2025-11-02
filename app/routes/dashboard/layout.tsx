/**
 * @fileoverview Dashboard layout with sidebar navigation
 */

import { Link, Outlet, useLocation } from "react-router";

/**
 * Dashboard layout component with sidebar navigation
 */
export default function DashboardLayout() {
  const location = useLocation();

  const navigation = [
    { name: "Overview", href: "/dashboard", icon: "📊" },
    { name: "Analytics", href: "/dashboard/analytics", icon: "📈" },
    { name: "Settings", href: "/dashboard/settings", icon: "⚙️" },
    { name: "Profile", href: "/dashboard/profile", icon: "👤" },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r min-h-screen">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Dashboard</h2>
          
          <nav className="space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
}