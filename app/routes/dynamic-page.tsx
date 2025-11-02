/**
 * @fileoverview Dynamic page - catch-all route for CMS content
 * This demonstrates the final catch-all route (*) for dynamic content
 */

import { Link } from "react-router";
// Inline types

export async function loader({ params }: { params: Record<string, string> }) {
  const slug = params["*"] || "";
  
  // Simulate CMS content lookup
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // Mock CMS pages
  const cmsPages = {
    "privacy-policy": {
      title: "Privacy Policy",
      content: "This is our privacy policy page content...",
      lastModified: "2024-12-15",
      author: "Legal Team",
    },
    "terms-of-service": {
      title: "Terms of Service", 
      content: "These are our terms of service...",
      lastModified: "2024-12-10",
      author: "Legal Team",
    },
    "company/history": {
      title: "Company History",
      content: "Our company was founded in...",
      lastModified: "2024-11-20",
      author: "Marketing Team",
    },
    "blog/getting-started-with-react-router": {
      title: "Getting Started with React Router",
      content: "React Router is a powerful library for handling routing in React applications...",
      lastModified: "2025-01-01",
      author: "Tech Team",
    },
  };

  const page = cmsPages[slug as keyof typeof cmsPages];
  
  if (!page) {
    // Return 404 data instead of throwing to demonstrate catch-all behavior
    return {
      found: false,
      slug,
      suggestions: Object.keys(cmsPages),
    };
  }

  return {
    found: true,
    slug,
    page,
  };
}

export default function DynamicPage({ loaderData }: { loaderData: any }) {
  if (!loaderData.found) {
    // 404 page
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            The page <code className="bg-gray-200 px-2 py-1 rounded">/{loaderData.slug}</code> could not be found.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-blue-900 mb-4">Catch-All Route Demo</h2>
            <p className="text-blue-800 text-sm mb-4">
              This page is handled by a catch-all route (*) that captures any unmatched URLs. 
              It's typically used for:
            </p>
            <ul className="text-blue-800 text-sm text-left space-y-1">
              <li>• Dynamic content from a CMS</li>
              <li>• Custom 404 pages</li>
              <li>• Fallback handling for unknown routes</li>
            </ul>
          </div>

          <div className="text-left bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h3 className="font-semibold text-gray-900 mb-4">Available Pages:</h3>
            <div className="space-y-2">
              {loaderData.suggestions?.map((suggestion: string) => (
                <Link
                  key={suggestion}
                  to={`/${suggestion}`}
                  className="block text-blue-600 hover:text-blue-800"
                >
                  /{suggestion}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-x-4">
            <Link
              to="/"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dynamic content page
  const { page } = loaderData;
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <article className="bg-white rounded-lg shadow-sm border overflow-hidden">
          {/* Header */}
          <div className="px-8 py-6 border-b">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {page?.title}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>By {page?.author}</span>
                  <span>•</span>
                  <span>Updated {page?.lastModified ? new Date(page.lastModified).toLocaleDateString() : 'Unknown'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-yellow-900 mb-2">Dynamic Content Demo</h3>
              <p className="text-yellow-800 text-sm">
                This page was loaded dynamically using the slug: 
                <code className="bg-yellow-100 px-2 py-1 rounded ml-1">{loaderData.slug}</code>
              </p>
              <p className="text-yellow-800 text-sm mt-2">
                In a real application, this content would come from a CMS or database.
              </p>
            </div>

            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed">
                {page?.content}
              </p>
              
              <p className="text-gray-700 mt-6">
                This is a demonstration of how catch-all routes can be used to create 
                dynamic pages. The route pattern <code>route("*", "./routes/dynamic-page.tsx")</code> 
                captures any URL that doesn't match previous routes and allows you to 
                handle it programmatically.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
                Common Use Cases
              </h2>
              
              <ul className="space-y-2 text-gray-700">
                <li>• Blog posts with custom slugs</li>
                <li>• Product pages with SEO-friendly URLs</li>
                <li>• Landing pages created in a CMS</li>
                <li>• Documentation pages</li>
                <li>• Custom 404 error pages</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 py-4 bg-gray-50 border-t">
            <div className="flex justify-between items-center">
              <Link 
                to="/" 
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                ← Back to Home
              </Link>
              <div className="text-sm text-gray-500">
                Last modified: {page?.lastModified ? new Date(page.lastModified).toLocaleDateString() : 'Unknown'}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}