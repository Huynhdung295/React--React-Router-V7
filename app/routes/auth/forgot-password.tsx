/**
 * @fileoverview Forgot password page with email reset functionality
 */

import { Form, Link } from "react-router";
// Inline types

/**
 * Forgot password action handler
 */
export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const email = formData.get("email") as string;

  if (!email || !email.includes("@")) {
    return {
      error: "Please enter a valid email address",
    };
  }

  // Simulate sending reset email
  console.log("Password reset requested for:", email);
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    success: true,
    email,
  };
}

/**
 * Forgot password page component
 */
export default function ForgotPassword({ actionData }: { actionData?: any }) {
  if (actionData?.success) {
    return (
      <>
        <div className="text-center mb-8">
          <div className="text-green-500 text-6xl mb-4">📧</div>
          <h2 className="text-3xl font-bold text-gray-900">Check Your Email</h2>
          <p className="mt-2 text-gray-600">
            We've sent a password reset link to:
          </p>
          <p className="mt-1 font-medium text-gray-900">
            {actionData.email}
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Next Steps:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>1. Check your email inbox</li>
              <li>2. Click the reset link in the email</li>
              <li>3. Create a new password</li>
              <li>4. Sign in with your new password</li>
            </ul>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              Didn't receive the email? Check your spam folder or try again.
            </p>
            <Link 
              to="/forgot-password" 
              className="text-blue-600 hover:underline font-medium"
            >
              Send another reset email
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center">
          <Link 
            to="/login" 
            className="text-blue-600 hover:underline font-medium"
          >
            ← Back to Sign In
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Forgot Password?</h2>
        <p className="mt-2 text-gray-600">
          No worries! Enter your email and we'll send you a reset link.
        </p>
      </div>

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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email address"
          />
          <p className="mt-2 text-sm text-gray-500">
            We'll send a password reset link to this email address.
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Send Reset Link
        </button>
      </Form>

      <div className="mt-6 text-center space-y-2">
        <p className="text-sm text-gray-600">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Sign in here
          </Link>
        </p>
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