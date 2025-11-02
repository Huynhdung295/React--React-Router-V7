import { useParams } from "react-router";

export default function TeamSettings() {
  const { teamId } = useParams();
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Team Settings</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Team Name</label>
          <input type="text" className="w-full border rounded px-3 py-2" defaultValue="Development Team" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea className="w-full border rounded px-3 py-2 h-24" defaultValue="Main development team"></textarea>
        </div>
        <div>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Private team
          </label>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Save Changes</button>
          <button type="button" className="bg-red-500 text-white px-4 py-2 rounded">Delete Team</button>
        </div>
      </form>
    </div>
  );
}