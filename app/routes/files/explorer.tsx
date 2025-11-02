/**
 * @fileoverview File explorer - handles all file paths with splat route (*)
 */

import { Link, useParams } from "react-router";
// Inline types

export async function loader({ params }: { params: Record<string, string> }) {
  const filePath = params["*"] || "";
  
  // Simulate file system navigation
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Parse the path to determine if it's a file or folder
  const pathSegments = filePath.split('/').filter(Boolean);
  const fileName = pathSegments[pathSegments.length - 1];
  const isFile = fileName && fileName.includes('.');
  
  if (isFile) {
    // Return file details
    return {
      type: "file",
      path: filePath,
      name: fileName,
      size: "2.4 KB",
      modified: "2025-01-01",
      content: `This is the content of ${fileName}.\n\nThis file is located at: ${filePath}\n\nThis demonstrates how splat routes (*) can capture any path structure and handle it dynamically.`,
    };
  } else {
    // Return folder contents
    const folderName = fileName || "Unknown Folder";
    return {
      type: "folder",
      path: filePath,
      name: folderName,
      items: [
        { name: "subfolder", type: "folder", size: null, modified: "2024-12-30" },
        { name: "document.pdf", type: "file", size: "1.8 MB", modified: "2024-12-28" },
        { name: "image.png", type: "file", size: "456 KB", modified: "2024-12-25" },
        { name: "data.json", type: "file", size: "12 KB", modified: "2024-12-20" },
      ],
    };
  }
}

export default function FileExplorer({ loaderData }: { loaderData: any }) {
  const params = useParams();
  const filePath = params["*"] || "";

  if (loaderData.type === "file") {
    // File view
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-3xl">📄</div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{loaderData.name}</h2>
              <p className="text-gray-600">
                {loaderData.size} • Modified {new Date(loaderData.modified).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h3 className="font-medium text-gray-900 mb-2">File Path Analysis</h3>
            <p className="text-sm text-gray-600">
              Full path: <code className="bg-gray-200 px-2 py-1 rounded">/files/{filePath}</code>
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Captured by splat (*): <code className="bg-gray-200 px-2 py-1 rounded">{filePath}</code>
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">File Content</h3>
            <pre className="text-sm text-gray-700 whitespace-pre-wrap">
              {loaderData.content}
            </pre>
          </div>

          <div className="flex space-x-3 mt-6">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Download
            </button>
            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Edit
            </button>
            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Share
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Folder view
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">📁</div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{loaderData.name}</h2>
              <p className="text-sm text-gray-600">
                Path: /files/{filePath}
              </p>
            </div>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {loaderData.items.map((item: any) => (
            <div key={item.name} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-xl">
                    {item.type === "folder" ? "📁" : "📄"}
                  </div>
                  <div>
                    <Link
                      to={`/files/${filePath}/${item.name}`}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {item.name}
                    </Link>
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

      {/* Path explanation */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Splat Route Explanation</h3>
        <p className="text-blue-800 text-sm">
          This page handles any path after <code>/files/</code> using a splat route (*). 
          The captured path is: <code className="bg-blue-100 px-2 py-1 rounded">{filePath || "(empty)"}</code>
        </p>
        <p className="text-blue-800 text-sm mt-2">
          Try navigating deeper by clicking on folders above, or visit any arbitrary path like 
          <code className="bg-blue-100 px-2 py-1 rounded">/files/any/deep/path/structure</code>
        </p>
      </div>
    </div>
  );
}