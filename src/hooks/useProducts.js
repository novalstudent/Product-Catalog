import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "https://fakestoreapi.com/products";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Untuk ambil produk berdasarkan kategori
  const fetchProducts = async (category = "all") => {
    try {
      setLoading(true);
      setError("");

      let url = API_BASE_URL;

      if (category !== "all") {
        url = `${API_BASE_URL}/category/${encodeURIComponent(category)}`;
      }

      const response = await axios.get(url);
      setProducts(response.data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data produk. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  // Untuk pertama kali aplikasi dibuka
  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productsResponse, categoriesResponse] = await Promise.all([axios.get(API_BASE_URL), axios.get(`${API_BASE_URL}/categories`)]);

        if (isMounted) {
          setProducts(productsResponse.data);
          setCategories(categoriesResponse.data);
        }
      } catch (err) {
        console.error(err);

        if (isMounted) {
          setError("Gagal mengambil data produk. Silakan coba lagi.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    products,
    categories,
    loading,
    error,
    fetchProducts,
  };
}

export default useProducts;
