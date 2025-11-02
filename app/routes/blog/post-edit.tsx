import { useParams } from "react-router";

export default function BlogPostEdit() {
  const { slug } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Post: {slug}</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Content</label>
            <textarea className="w-full border rounded px-3 py-2 h-32"></textarea>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
        </form>
      </div>
    </div>
  );
}