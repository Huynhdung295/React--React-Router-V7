import { useParams } from "react-router";

export default function ProductDetails() {
  const { productId, lang } = useParams();
  
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">
          Product {productId} {lang && `(${lang})`}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-200 aspect-square rounded-lg flex items-center justify-center">
            <span className="text-gray-500">Product Image</span>
          </div>
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold">Product Name</h2>
              <p className="text-2xl font-bold text-blue-600">$199.99</p>
            </div>
            <p className="text-gray-600">Product description goes here...</p>
            <button className="bg-blue-500 text-white px-6 py-2 rounded">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}