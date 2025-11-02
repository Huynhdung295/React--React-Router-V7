import { useParams } from "react-router";

export default function AdminStoreProduct() {
  const { storeId, productId } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Store Product Management</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <p>Store ID: {storeId}</p>
        <p>Product ID: {productId}</p>
      </div>
    </div>
  );
}