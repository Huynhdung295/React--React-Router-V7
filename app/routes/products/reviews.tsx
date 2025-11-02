import { useParams } from "react-router";

export default function ProductReviews() {
  const { productId, lang } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Reviews for Product {productId} {lang && `(${lang})`}
      </h1>
      <div className="space-y-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center mb-2">
            <span className="font-semibold">John Doe</span>
            <span className="ml-2 text-yellow-500">★★★★★</span>
          </div>
          <p className="text-gray-600">Great product! Highly recommended.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center mb-2">
            <span className="font-semibold">Jane Smith</span>
            <span className="ml-2 text-yellow-500">★★★★☆</span>
          </div>
          <p className="text-gray-600">Good quality, fast shipping.</p>
        </div>
      </div>
    </div>
  );
}