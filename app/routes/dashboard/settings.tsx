/**
 * @fileoverview Dashboard settings page
 */

import { Form } from "react-router";
// Inline types

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const settings = Object.fromEntries(formData);
  
  // Simulate saving settings
  console.log("Settings updated:", settings);
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return { success: true };
}

export async function loader({ request }: { request: Request }) {
  return {
    settings: {
      siteName: "React Router Demo",
      siteDescription: "Comprehensive routing examples",
      emailNotifications: true,
      pushNotifications: false,
      theme: "light",
      language: "en",
    },
  };
}

export default function DashboardSettings({ loaderData, actionData }: { loaderData: any; actionData?: any }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Manage your application settings and preferences.</p>
      </div>

      {actionData?.success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800">Settings updated successfully!</p>
        </div>
      )}

      <Form method="post" className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">General Settings</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name
              </label>
              <input
                type="text"
                name="siteName"
                defaultValue={loaderData.settings.siteName}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Description
              </label>
              <textarea
                name="siteDescription"
                rows={3}
                defaultValue={loaderData.settings.siteDescription}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h2>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                name="emailNotifications"
                defaultChecked={loaderData.settings.emailNotifications}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                Email notifications
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="pushNotifications"
                defaultChecked={loaderData.settings.pushNotifications}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                Push notifications
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Save Settings
          </button>
        </div>
      </Form>
    </div>
  );
}