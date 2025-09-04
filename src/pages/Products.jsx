import products from "../data/products";
import ProductCard from "../components/ProductCard";
import mixpanel from "mixpanel-browser";

function Products() {
  mixpanel.track("Search Performed", {
    search_query: "all products",
    search_results_count: products.length,
  });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
export default Products;