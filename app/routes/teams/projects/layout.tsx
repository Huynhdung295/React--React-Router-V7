import { Outlet, NavLink, useParams } from "react-router";

export default function TeamProjectLayout() {
  const { teamId, projectId } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Project {projectId} - Team {teamId}</h1>
      <div className="flex gap-6">
        <nav className="w-48">
          <div className="space-y-2">
            <NavLink 
              to={`/teams/${teamId}/projects/${projectId}`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
              end
            >
              Overview
            </NavLink>
            <NavLink 
              to={`/teams/${teamId}/projects/${projectId}/tasks`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Tasks
            </NavLink>
            <NavLink 
              to={`/teams/${teamId}/projects/${projectId}/files`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`
              }
            >
              Files
            </NavLink>
            <NavLink 
              to={`/teams/${teamId}/projects/${projectId}/settings`}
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