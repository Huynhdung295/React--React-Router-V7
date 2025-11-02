export default function BlogCategories() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Blog Categories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold">Technology</h3>
          <p className="text-gray-600">Tech articles</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold">Design</h3>
          <p className="text-gray-600">Design articles</p>
        </div>
      </div>
    </div>
  );
}