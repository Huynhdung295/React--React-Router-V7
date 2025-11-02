/**
 * @fileoverview User details page - demonstrates dynamic parameter (:userId)
 */

import { Link } from "react-router";
interface LoaderData {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
    joinDate: string;
    lastLogin: string;
  };
  activities: Array<{
    id: number;
    action: string;
    timestamp: string;
    ip: string;
  }>;
}

export async function loader({ params }: { params: Record<string, string> }) {
  const { userId } = params;
  
  // Simulate API call to fetch user
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Mock user data
  const users = {
    "1": { id: "1", name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", joinDate: "2023-01-15", lastLogin: "2025-01-01" },
    "2": { id: "2", name: "Jane Smith", email: "jane@example.com", role: "User", status: "Active", joinDate: "2023-03-22", lastLogin: "2024-12-30" },
    "3": { id: "3", name: "Bob Johnson", email: "bob@example.com", role: "User", status: "Inactive", joinDate: "2023-05-10", lastLogin: "2024-11-15" },
  };

  const user = users[userId as keyof typeof users];
  
  if (!user) {
    throw new Response("User not found", { status: 404 });
  }

  return {
    user,
    activities: [
      { id: 1, action: "Logged in", timestamp: "2025-01-01 10:30:00", ip: "192.168.1.1" },
      { id: 2, action: "Updated profile", timestamp: "2024-12-28 14:15:00", ip: "192.168.1.1" },
      { id: 3, action: "Changed password", timestamp: "2024-12-20 09:45:00", ip: "192.168.1.2" },
    ],
  };
}

export default function UserDetails({ loaderData }: { loaderData: LoaderData }) {
  const { user, activities } = loaderData;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-4">
          <li>
            <Link to="/users" className="text-gray-500 hover:text-gray-700">
              Users
            </Link>
          </li>
          <li>
            <span className="text-gray-400">/</span>
          </li>
          <li>
            <span className="text-gray-900 font-medium">{user.name}</span>
          </li>
        </ol>
      </nav>

      {/* User header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-blue-600">
                {user.name.split(' ').map((n: string) => n[0]).join('')}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  user.role === "Admin" 
                    ? "bg-purple-100 text-purple-800"
                    : user.role === "Moderator"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-gray-100 text-gray-800"
                }`}>
                  {user.role}
                </span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  user.status === "Active" 
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}>
                  {user.status}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <Link
              to={`/users/${user.id}/edit`}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Edit User
            </Link>
            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Send Message
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* User information */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">User Information</h2>
          
          <dl className="space-y-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">User ID</dt>
              <dd className="text-sm text-gray-900">{user.id}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="text-sm text-gray-900">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Role</dt>
              <dd className="text-sm text-gray-900">{user.role}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Status</dt>
              <dd className="text-sm text-gray-900">{user.status}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Join Date</dt>
              <dd className="text-sm text-gray-900">{new Date(user.joinDate).toLocaleDateString()}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Last Login</dt>
              <dd className="text-sm text-gray-900">{new Date(user.lastLogin).toLocaleDateString()}</dd>
            </div>
          </dl>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          
          <div className="space-y-4">
            {activities.map((activity: any) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(activity.timestamp).toLocaleString()} • IP: {activity.ip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
        
        <div className="flex space-x-4">
          <button className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700 transition-colors">
            Reset Password
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
            Activate Account
          </button>
          <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors">
            Suspend Account
          </button>
        </div>
      </div>
    </div>
  );
}