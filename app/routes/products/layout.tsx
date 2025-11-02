/**
 * @fileoverview Products layout - demonstrates optional language parameter (:lang?)
 */

import { Link, Outlet, useParams } from "react-router";

export default function ProductsLayout() {
  const params = useParams();
  const lang = params.lang || "en";

  const translations = {
    en: {
      title: "Products",
      subtitle: "Browse our product catalog",
      categories: "Categories",
      allProducts: "All Products",
    },
    vi: {
      title: "Sản phẩm",
      subtitle: "Duyệt danh mục sản phẩm của chúng tôi",
      categories: "Danh mục",
      allProducts: "Tất cả sản phẩm",
    },
  };

  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t.title}</h1>
              <p className="text-gray-600">{t.subtitle}</p>
            </div>
            
            {/* Language switcher */}
            <div className="flex space-x-2">
              <Link
                to="/products"
                className={`px-3 py-1 rounded text-sm ${
                  lang === "en" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                English
              </Link>
              <Link
                to="/vi/products"
                className={`px-3 py-1 rounded text-sm ${
                  lang === "vi" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Tiếng Việt
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation */}
        <div className="mb-6">
          <nav className="flex space-x-6">
            <Link
              to={lang === "vi" ? "/vi/products" : "/products"}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              {t.allProducts}
            </Link>
            <Link
              to={lang === "vi" ? "/vi/products/categories/electronics" : "/products/categories/electronics"}
              className="text-gray-600 hover:text-gray-900"
            >
              Electronics
            </Link>
            <Link
              to={lang === "vi" ? "/vi/products/categories/clothing" : "/products/categories/clothing"}
              className="text-gray-600 hover:text-gray-900"
            >
              Clothing
            </Link>
          </nav>
        </div>

        <Outlet />
      </div>

      {/* Back to home */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}