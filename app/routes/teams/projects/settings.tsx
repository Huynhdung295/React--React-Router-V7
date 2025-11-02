import { useParams } from "react-router";

export default function ProjectSettings() {
  const { teamId, projectId } = useParams();
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Project Settings</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Project Name</label>
          <input type="text" className="w-full border rounded px-3 py-2" defaultValue="Project Alpha" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea className="w-full border rounded px-3 py-2 h-24" defaultValue="Web application project"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select className="w-full border rounded px-3 py-2">
            <option>Active</option>
            <option>On Hold</option>
            <option>Completed</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Due Date</label>
          <input type="date" className="w-full border rounded px-3 py-2" />
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Save Changes</button>
          <button type="button" className="bg-red-500 text-white px-4 py-2 rounded">Archive Project</button>
        </div>
      </form>
    </div>
  );
}