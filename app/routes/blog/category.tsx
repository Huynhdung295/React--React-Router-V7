import { useParams } from "react-router";

export default function BlogCategory() {
  const { slug } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Category: {slug}</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <p>Posts in {slug} category</p>
      </div>
    </div>
  );
}