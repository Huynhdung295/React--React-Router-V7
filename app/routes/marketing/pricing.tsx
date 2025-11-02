/**
 * @fileoverview Pricing page - demonstrates marketing layout usage
 */

import { Link } from "react-router";
// Inline types

export async function loader({ request }: { request: Request }) {
  return {
    plans: [
      {
        name: "Starter",
        price: 0,
        period: "month",
        description: "Perfect for getting started",
        features: [
          "Up to 5 routes",
          "Basic routing patterns",
          "Community support",
          "Documentation access",
        ],
        popular: false,
      },
      {
        name: "Professional",
        price: 29,
        period: "month", 
        description: "For growing applications",
        features: [
          "Unlimited routes",
          "All routing patterns",
          "Priority support",
          "Advanced examples",
          "Custom layouts",
        ],
        popular: true,
      },
      {
        name: "Enterprise",
        price: 99,
        period: "month",
        description: "For large-scale applications",
        features: [
          "Everything in Professional",
          "Dedicated support",
          "Custom training",
          "SLA guarantee",
          "White-label options",
        ],
        popular: false,
      },
    ],
  };
}

export default function Pricing({ loaderData }: { loaderData: any }) {
  const { plans } = loaderData;

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your routing needs. All plans include our comprehensive 
            React Router v7 examples and documentation.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan: any) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-lg shadow-lg border-2 p-8 ${
                plan.popular ? "border-blue-500" : "border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                  plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {plan.price === 0 ? "Get Started Free" : "Start Free Trial"}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                What routing patterns are included?
              </h3>
              <p className="text-gray-600 text-sm">
                All plans include access to our comprehensive routing examples including 
                nested routes, dynamic parameters, splat routes, and protected routes.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Can I upgrade or downgrade anytime?
              </h3>
              <p className="text-gray-600 text-sm">
                Yes! You can change your plan at any time. Changes take effect immediately 
                and we'll prorate any differences.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Is there a free trial?
              </h3>
              <p className="text-gray-600 text-sm">
                All paid plans come with a 14-day free trial. No credit card required 
                to get started.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                What support is included?
              </h3>
              <p className="text-gray-600 text-sm">
                Starter includes community support, Professional gets priority email support, 
                and Enterprise includes dedicated support with SLA.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-600 mb-8">
            Join thousands of developers using our React Router examples.
          </p>
          <div className="space-x-4">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              Start Free Trial
            </Link>
            <Link
              to="/contact"
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-md hover:bg-gray-50 transition-colors font-medium"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}