import { useMemo, useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductFilter from "./ProductFilter";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import Pagination from "./Pagination";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

function ProductCatalog() {
  const { products, categories, loading, error, fetchProducts } = useProducts();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    fetchProducts(category);
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    setToast(`${product.title} berhasil ditambahkan ke keranjang`);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  const handleResetFilter = () => {
    setSearchTerm("");
    setSortOrder("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSelectedCategory("all");
    setCurrentPage(1);
    fetchProducts("all");
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchTerm.trim() !== "") {
      result = result.filter((product) => product.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (minPrice !== "") {
      result = result.filter((product) => product.price >= Number(minPrice));
    }

    if (maxPrice !== "") {
      result = result.filter((product) => product.price <= Number(maxPrice));
    }

    if (minRating !== "") {
      result = result.filter((product) => product.rating?.rate >= Number(minRating));
    }

    if (sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchTerm, minPrice, maxPrice, minRating, sortOrder]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => fetchProducts(selectedCategory)} />;
  }

  return (
    <div className="catalog-container">
      {toast && <div className="toast">{toast}</div>}

      <header className="catalog-header">
        <h1>Product Catalog</h1>
        <p>Aplikasi katalog produk menggunakan React, Axios, dan Fake Store API</p>
      </header>

      <section className="summary-box">
        <div>
          <h3>{products.length}</h3>
          <p>Total Produk</p>
        </div>

        <div>
          <h3>{filteredProducts.length}</h3>
          <p>Produk Ditampilkan</p>
        </div>

        <div>
          <h3>{cart.length}</h3>
          <p>Keranjang</p>
        </div>
      </section>

      <ProductFilter
        categories={categories}
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
        sortOrder={sortOrder}
        minPrice={minPrice}
        maxPrice={maxPrice}
        minRating={minRating}
        setSearchTerm={setSearchTerm}
        setSortOrder={setSortOrder}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
        setMinRating={setMinRating}
        setCurrentPage={setCurrentPage}
        onCategoryChange={handleCategoryChange}
        onResetFilter={handleResetFilter}
      />

      {currentProducts.length === 0 ? (
        <div className="empty-state">
          <h2>Produk tidak ditemukan</h2>
          <p>Coba ubah kata kunci atau filter pencarian.</p>
        </div>
      ) : (
        <section className="product-grid">
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} onDetail={setSelectedProduct} onAddToCart={handleAddToCart} />
          ))}
        </section>
      )}

      <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={handlePageChange} />

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />}
    </div>
  );
}

export default ProductCatalog;
