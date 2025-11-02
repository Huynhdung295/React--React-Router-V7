import { useParams } from "react-router";

export default function TeamOverview() {
  const { teamId } = useParams();
  
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Team Overview</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Team ID</p>
            <p className="font-semibold">{teamId}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Members</p>
            <p className="font-semibold">5</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Active Projects</p>
            <p className="font-semibold">3</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Created</p>
            <p className="font-semibold">Jan 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
}