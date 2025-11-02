import { useParams } from "react-router";

export default function TeamProjects() {
  const { teamId } = useParams();
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Projects</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm">New Project</button>
      </div>
      <div className="grid gap-4">
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Project Alpha</h3>
          <p className="text-gray-600 text-sm mb-2">Web application development</p>
          <div className="flex justify-between items-center">
            <span className="text-sm text-green-600">Active</span>
            <button className="text-blue-500 text-sm">View Details</button>
          </div>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-semibold mb-2">Project Beta</h3>
          <p className="text-gray-600 text-sm mb-2">Mobile app development</p>
          <div className="flex justify-between items-center">
            <span className="text-sm text-yellow-600">In Progress</span>
            <button className="text-blue-500 text-sm">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
}