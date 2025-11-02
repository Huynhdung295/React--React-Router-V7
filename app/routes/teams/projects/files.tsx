import { useParams } from "react-router";

export default function ProjectFiles() {
  const { teamId, projectId } = useParams();
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Project Files</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm">Upload File</button>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 border rounded">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
              📄
            </div>
            <div className="ml-3">
              <p className="font-medium">project-spec.pdf</p>
              <p className="text-sm text-gray-600">2.5 MB • 2 days ago</p>
            </div>
          </div>
          <button className="text-blue-500 text-sm">Download</button>
        </div>
        <div className="flex items-center justify-between p-3 border rounded">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
              🖼️
            </div>
            <div className="ml-3">
              <p className="font-medium">design-mockup.png</p>
              <p className="text-sm text-gray-600">1.2 MB • 1 week ago</p>
            </div>
          </div>
          <button className="text-blue-500 text-sm">Download</button>
        </div>
      </div>
    </div>
  );
}