import { useParams } from "react-router";

export default function ProjectTasks() {
  const { teamId, projectId } = useParams();
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Tasks</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm">Add Task</button>
      </div>
      <div className="space-y-3">
        <div className="border rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Design Homepage</h3>
              <p className="text-sm text-gray-600">Due: Tomorrow</p>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Completed</span>
          </div>
        </div>
        <div className="border rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Implement API</h3>
              <p className="text-sm text-gray-600">Due: Next week</p>
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">In Progress</span>
          </div>
        </div>
        <div className="border rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Write Tests</h3>
              <p className="text-sm text-gray-600">Due: Next month</p>
            </div>
            <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm">Todo</span>
          </div>
        </div>
      </div>
    </div>
  );
}