export default function Testimonials() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8">What Our Customers Say</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="ml-4">
              <h3 className="font-semibold">John Doe</h3>
              <p className="text-gray-600 text-sm">CEO, Tech Corp</p>
            </div>
          </div>
          <p className="text-gray-700">"This product has transformed our business. Highly recommended!"</p>
          <div className="mt-4 text-yellow-500">★★★★★</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">
              JS
            </div>
            <div className="ml-4">
              <h3 className="font-semibold">Jane Smith</h3>
              <p className="text-gray-600 text-sm">CTO, StartupXYZ</p>
            </div>
          </div>
          <p className="text-gray-700">"Amazing features and great support team. Love it!"</p>
          <div className="mt-4 text-yellow-500">★★★★★</div>
        </div>
      </div>
    </div>
  );
}