import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  // ✅ Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/products`);
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      setError("❌ Failed to fetch products. Please try again.");
      setLoading(false);
      console.error(err);
    }
  };

  // ✅ Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.delete(`${API_URL}/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      alert("🗑️ Product deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete product.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">📦 Product List</h2>

      {/* Error Message */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Loading State */}
      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p>Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="alert alert-info text-center">No products available.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Price ($)</th>
                <th>Stock</th>
                <th>Supplier</th>
                <th>Available</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod, index) => (
                <tr key={prod._id || index}>
                  <td>{index + 1}</td>
                  <td>{prod.productName}</td>
                  <td>{prod.description}</td>
                  <td>{prod.category}</td>
                  <td>{prod.price}</td>
                  <td>{prod.quantity}</td>
                  <td>{prod.supplier}</td>
                  <td>{prod.inStock ? "✅ Yes" : "❌ No"}</td>
                  <td>
                    {/* Edit Button */}
                    <Link to={`/edit/${prod._id}`} className="btn btn-sm btn-primary me-2">
                      ✏️ Edit
                    </Link>

                    {/* Delete Button */}
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(prod._id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewProducts;
