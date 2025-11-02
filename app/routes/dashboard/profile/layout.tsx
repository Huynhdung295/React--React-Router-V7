import { Outlet, NavLink } from "react-router";

export default function ProfileLayout() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
      <div className="flex gap-6">
        <nav className="w-48">
          <div className="space-y-2">
            <NavLink 
              to="/dashboard/profile" 
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
              end
            >
              Personal Info
            </NavLink>
            <NavLink 
              to="/dashboard/profile/security" 
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Security
            </NavLink>
            <NavLink 
              to="/dashboard/profile/preferences" 
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Preferences
            </NavLink>
          </div>
        </nav>
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}