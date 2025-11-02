/**
 * @fileoverview Products list page with language support
 */

import { Link, useParams } from "react-router";
interface LoaderData {
  products: Array<{
    id: string;
    name: string;
    price: number;
    category: string;
  }>;
  lang: string;
}

export async function loader({ params }: { params: Record<string, string> }) {
  const lang = params.lang || "en";
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const products = [
    {
      id: "1",
      name: { en: "Smartphone", vi: "Điện thoại thông minh" },
      price: 699,
      category: "electronics",
      image: "📱",
    },
    {
      id: "2", 
      name: { en: "Laptop", vi: "Máy tính xách tay" },
      price: 1299,
      category: "electronics",
      image: "💻",
    },
    {
      id: "3",
      name: { en: "T-Shirt", vi: "Áo thun" },
      price: 29,
      category: "clothing",
      image: "👕",
    },
    {
      id: "4",
      name: { en: "Jeans", vi: "Quần jean" },
      price: 89,
      category: "clothing", 
      image: "👖",
    },
  ];

  return {
    products,
    lang,
    translations: {
      en: {
        viewProduct: "View Product",
        price: "Price",
        category: "Category",
      },
      vi: {
        viewProduct: "Xem sản phẩm",
        price: "Giá",
        category: "Danh mục",
      },
    },
  };
}

export default function ProductsList({ loaderData }: { loaderData: any }) {
  const { products, lang, translations } = loaderData;
  const t = translations[lang as keyof typeof translations];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product: any) => (
        <div key={product.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="p-6 text-center">
            <div className="text-6xl mb-4">{product.image}</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {product.name[lang as keyof typeof product.name]}
            </h3>
            <p className="text-gray-600 mb-2">
              {t.category}: {product.category}
            </p>
            <p className="text-2xl font-bold text-blue-600 mb-4">
              ${product.price}
            </p>
            <Link
              to={lang === "vi" ? `/vi/products/${product.id}` : `/products/${product.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors inline-block"
            >
              {t.viewProduct}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}