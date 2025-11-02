import { useParams } from "react-router";

export default function ProjectOverview() {
  const { teamId, projectId } = useParams();
  
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Project Overview</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Project ID</p>
            <p className="font-semibold">{projectId}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Team</p>
            <p className="font-semibold">{teamId}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <p className="font-semibold text-green-600">Active</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Progress</p>
            <p className="font-semibold">75%</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="font-semibold mb-2">Recent Activity</h3>
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Task completed: UI Design</p>
          <p className="text-sm text-gray-600">New file uploaded: design.pdf</p>
        </div>
      </div>
    </div>
  );
}