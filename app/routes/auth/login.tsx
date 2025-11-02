/**
 * @fileoverview Login page with form handling and authentication
 */

import { Form, Link, redirect } from "react-router";
// Inline types

/**
 * Login action handler
 */
export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const remember = formData.get("remember") === "on";

  // Simulate authentication
  console.log("Login attempt:", { email, password, remember });
  
  // In real app, validate credentials against database
  if (email === "demo@example.com" && password === "password") {
    // Set session/cookie here
    return redirect("/dashboard");
  }

  return {
    error: "Invalid email or password",
  };
}

/**
 * Login page loader
 */
export async function loader({ request }: { request: Request }) {
  // Check if user is already logged in
  // In real app, check session/token
  return {
    demoCredentials: {
      email: "demo@example.com",
      password: "password",
    },
  };
}

/**
 * Login page component
 */
export default function Login({ loaderData, actionData }: { loaderData?: any; actionData?: any }) {
  return (
    <>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Sign In</h2>
        <p className="mt-2 text-gray-600">
          Welcome back! Please sign in to your account.
        </p>
      </div>

      {/* Demo credentials info */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-sm font-medium text-blue-800 mb-2">Demo Credentials:</h3>
        <p className="text-sm text-blue-700">
          Email: {loaderData.demoCredentials.email}<br />
          Password: {loaderData.demoCredentials.password}
        </p>
      </div>

      {/* Error message */}
      {actionData?.error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{actionData.error}</p>
        </div>
      )}

      <Form method="post" className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            defaultValue={loaderData.demoCredentials.email}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            defaultValue={loaderData.demoCredentials.password}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              name="remember"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>

          <Link 
            to="/forgot-password" 
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Sign In
        </button>
      </Form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline font-medium">
            Sign up here
          </Link>
        </p>
      </div>
    </>
  );
}