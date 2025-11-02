import { useParams } from "react-router";

export default function BlogAuthor() {
  const { authorId } = useParams();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Author: {authorId}</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <p>Posts by {authorId}</p>
      </div>
    </div>
  );
}