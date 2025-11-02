import { useParams } from "react-router";

export default function BlogPost() {
  const { slug } = useParams();
  
  return (
    <div className="p-6">
      <article className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">{slug}</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <p>Blog post content for: {slug}</p>
        </div>
      </article>
    </div>
  );
}