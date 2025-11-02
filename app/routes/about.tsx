/**
 * @fileoverview About page - simple static route example
 */

import { Link } from "react-router";

interface LoaderData {
  title: string;
  company: {
    name: string;
    founded: string;
    mission: string;
  };
  team: Array<{
    name: string;
    role: string;
    bio: string;
  }>;
  features: Array<{
    title: string;
    description: string;
  }>;
}

/**
 * About page loader - demonstrates data loading for static pages
 */
export async function loader({ request }: { request: Request }) {
  return {
    title: "About Our Application",
    features: [
      "Complete React Router v7 implementation",
      "All routing patterns demonstrated",
      "TypeScript support with proper typing",
      "Responsive design with Tailwind CSS",
      "Professional code organization",
    ],
  };
}

/**
 * About page component
 */
export default function About({ loaderData }: { loaderData: LoaderData }) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {loaderData.title}
          </h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              This application demonstrates all the routing patterns and features 
              available in React Router v7, organized in a professional and 
              maintainable way.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Key Features
            </h2>
            
            <ul className="space-y-2 mb-8">
              {loaderData.features.map((feature: any, index: number) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                Routing Patterns Covered
              </h3>
              <ul className="text-blue-700 space-y-1">
                <li>• Basic static routes</li>
                <li>• Nested routes with layouts</li>
                <li>• Dynamic parameters (:param)</li>
                <li>• Optional parameters (:param?)</li>
                <li>• Splat routes (*)</li>
                <li>• Protected routes with auth guards</li>
                <li>• Pathless routes for grouping</li>
                <li>• Prefixed route groups</li>
                <li>• Index routes</li>
                <li>• Catch-all routes</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-between items-center pt-6 border-t">
            <Link 
              to="/" 
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Back to Home
            </Link>
            <Link 
              to="/contact" 
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}