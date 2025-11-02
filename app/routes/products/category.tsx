import { useParams } from "react-router";

export default function ProductCategory() {
  const { categoryId, lang } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Category: {categoryId} {lang && `(${lang})`}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold">Product 1</h3>
          <p className="text-gray-600">$99.99</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold">Product 2</h3>
          <p className="text-gray-600">$149.99</p>
        </div>
      </div>
    </div>
  );
}