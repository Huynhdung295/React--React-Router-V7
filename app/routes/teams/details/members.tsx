import { useParams } from "react-router";

export default function TeamMembers() {
  const { teamId } = useParams();
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Team Members</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm">Add Member</button>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 border rounded">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
              JD
            </div>
            <div className="ml-3">
              <p className="font-medium">John Doe</p>
              <p className="text-sm text-gray-600">Team Lead</p>
            </div>
          </div>
          <button className="text-red-500 text-sm">Remove</button>
        </div>
        <div className="flex items-center justify-between p-3 border rounded">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
              JS
            </div>
            <div className="ml-3">
              <p className="font-medium">Jane Smith</p>
              <p className="text-sm text-gray-600">Developer</p>
            </div>
          </div>
          <button className="text-red-500 text-sm">Remove</button>
        </div>
      </div>
    </div>
  );
}