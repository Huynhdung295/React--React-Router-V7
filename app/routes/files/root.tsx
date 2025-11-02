/**
 * @fileoverview File explorer root - shows root directory contents
 */

import { Link } from "react-router";
// Inline types

export async function loader({ request }: { request: Request }) {
  // Simulate fetching root directory contents
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return {
    items: [
      { name: "documents", type: "folder", size: null, modified: "2025-01-01" },
      { name: "images", type: "folder", size: null, modified: "2024-12-28" },
      { name: "projects", type: "folder", size: null, modified: "2024-12-25" },
      { name: "readme.txt", type: "file", size: "1.2 KB", modified: "2024-12-20" },
      { name: "config.json", type: "file", size: "856 B", modified: "2024-12-15" },
    ],
  };
}

export default function FilesRoot({ loaderData }: { loaderData: any }) {
  const { items } = loaderData;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-900">Root Directory</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {items.map((item: any) => (
            <div key={item.name} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">
                    {item.type === "folder" ? "📁" : "📄"}
                  </div>
                  <div>
                    {item.type === "folder" ? (
                      <Link
                        to={`/files/${item.name}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <Link
                        to={`/files/${item.name}`}
                        className="text-gray-900 hover:text-blue-600"
                      >
                        {item.name}
                      </Link>
                    )}
                    <p className="text-sm text-gray-500">
                      {item.type === "folder" ? "Folder" : `File • ${item.size}`}
                    </p>
                  </div>
                </div>
                
                <div className="text-sm text-gray-500">
                  {new Date(item.modified).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Demo links */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Try These Paths</h3>
        <div className="space-y-2">
          <Link
            to="/files/documents/project-a/report.pdf"
            className="block text-blue-600 hover:text-blue-800"
          >
            /files/documents/project-a/report.pdf
          </Link>
          <Link
            to="/files/images/vacation/beach.jpg"
            className="block text-blue-600 hover:text-blue-800"
          >
            /files/images/vacation/beach.jpg
          </Link>
          <Link
            to="/files/projects/react-app/src/components/Button.tsx"
            className="block text-blue-600 hover:text-blue-800"
          >
            /files/projects/react-app/src/components/Button.tsx
          </Link>
        </div>
      </div>
    </div>
  );
}