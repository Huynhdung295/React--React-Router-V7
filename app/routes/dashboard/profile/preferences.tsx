export default function Preferences() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Preferences</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Language</label>
          <select className="w-full border rounded px-3 py-2">
            <option>English</option>
            <option>Vietnamese</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Theme</label>
          <select className="w-full border rounded px-3 py-2">
            <option>Light</option>
            <option>Dark</option>
            <option>Auto</option>
          </select>
        </div>
        <div>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Email notifications
          </label>
        </div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Save Preferences</button>
      </form>
    </div>
  );
}