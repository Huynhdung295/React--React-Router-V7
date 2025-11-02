import { Outlet, NavLink, useParams } from "react-router";

export default function TeamDetailsLayout() {
  const { teamId } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Team {teamId}</h1>
      <div className="flex gap-6">
        <nav className="w-48">
          <div className="space-y-2">
            <NavLink 
              to={`/teams/${teamId}`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
              end
            >
              Overview
            </NavLink>
            <NavLink 
              to={`/teams/${teamId}/members`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Members
            </NavLink>
            <NavLink 
              to={`/teams/${teamId}/projects`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Projects
            </NavLink>
            <NavLink 
              to={`/teams/${teamId}/settings`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Settings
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