export default function TeamsList() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Teams</h1>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Create Team</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-2">Development Team</h3>
          <p className="text-gray-600 text-sm mb-2">5 members</p>
          <button className="text-blue-500 text-sm">View Details</button>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-2">Design Team</h3>
          <p className="text-gray-600 text-sm mb-2">3 members</p>
          <button className="text-blue-500 text-sm">View Details</button>
        </div>
      </div>
    </div>
  );
}