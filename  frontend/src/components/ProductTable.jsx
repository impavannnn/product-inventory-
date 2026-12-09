 import { useState, useEffect } from "react";
import "./ProductTable.css";

function ProductTable({ refresh }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const API = "http://127.0.0.1:5001/api/products";

  // Display products
  useEffect(() => {
    fetch(API)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setError("");
      })
      .catch(() => setError("Failed to load products"));
  }, [refresh]);

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error();

      setProducts(prev =>
        prev.filter(p => p.product_id !== id)
      );

      alert("Product deleted successfully!");
    } catch {
      alert("Failed to delete product");
    }
  };

  // Edit product
  const handleEdit = async (product) => {
    const productName = prompt("Product Name", product.product_name);
    if (productName === null) return;

    const category = prompt("Category", product.category);
    if (category === null) return;

    const unitPrice = prompt("Unit Price", product.unit_price);
    if (unitPrice === null) return;

    const quantity = prompt("Quantity", product.quantity);
    if (quantity === null) return;

    if (
      !productName.trim() ||
      !category.trim() ||
      !unitPrice.trim() ||
      !quantity.trim() ||
      !Number.isFinite(Number(unitPrice)) ||
      Number(unitPrice) < 0 ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 0
    ) {
      alert("Invalid product details");
      return;
    }

    try {
      const res = await fetch(`${API}/${product.product_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName,
          category,
          unitPrice: Number(unitPrice),
          quantity: Number(quantity)
        })
      });

      if (!res.ok) throw new Error();

      setProducts(prev =>
        prev.map(p =>
          p.product_id === product.product_id
            ? {
                ...p,
                product_name: productName,
                category,
                unit_price: Number(unitPrice).toFixed(2),
                quantity: Number(quantity)
              }
            : p
        )
      );

      alert("Product updated successfully!");
    } catch {
      alert("Failed to update product");
    }
  };

  // Category filtering
  const categories = [...new Set(products.map(p => p.category))];

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "";

  const filteredProducts = activeCategory
    ? products.filter(p => p.category === activeCategory)
    : products;

  // Calculate total inventory value
  const totalValue = products.reduce(
    (total, p) => total + Number(p.unit_price) * Number(p.quantity),
    0
  );

  // Count low stock products
  const lowStock = products.filter(p => Number(p.quantity) < 5).length;

  return (
    <div className="table-container">
      <h2>Available Products</h2>

      <div style={{
        backgroundColor: "#e8f5e9",
        color: "#1b5e20",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "15px"
      }}>
        <h3>
          Total Inventory Value: ₹{totalValue.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </h3>

        <p style={{ color: "red", fontWeight: "bold" }}>
          Low Stock Products: {lowStock}
        </p>
      </div>

      <select
        value={activeCategory}
        onChange={e => setSelectedCategory(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          fontSize: "16px",
          background: "white",
          color: "black",
          cursor: "pointer"
        }}
      >
        <option value="">All Categories</option>

        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {error && <p>{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Unit Price (₹)</th>
            <th>Quantity</th>
            <th>Total Value (₹)</th>
            <th>Stock Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map(product => (
            <tr
              key={product.product_id}
              style={Number(product.quantity) < 5 ? {
                backgroundColor: "#ffdddd",
                color: "#b71c1c"
              } : {}}
            >
              <td>{product.product_id}</td>
              <td>{product.product_name}</td>
              <td>{product.category}</td>
              <td>{product.unit_price}</td>
              <td>{product.quantity}</td>

              <td>
                {(product.unit_price * product.quantity).toFixed(2)}
              </td>

              <td style={{
                color: Number(product.quantity) < 5 ? "red" : "green",
                fontWeight: "bold"
              }}>
                {Number(product.quantity) < 5 ? "Low Stock" : "In Stock"}
              </td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(product.product_id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {filteredProducts.length === 0 && (
            <tr>
              <td colSpan="8">No products available</td>
            </tr>
          )}
        </tbody>
      </table>

      <p>
        Showing {filteredProducts.length} of {products.length} products
      </p>
    </div>
  );
}

export default ProductTable;