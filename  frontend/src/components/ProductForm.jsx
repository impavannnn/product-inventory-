import "./ProductForm.css";

 function ProductForm({ onProductAdded }) {
   const handleSubmit = async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const product = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch("http://127.0.0.1:5001/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    const data = await response.json();
    alert(data.message);
 if (response.ok) {
  form.reset();
  onProductAdded();
}
  } catch (error) {
    alert("Unable to connect to the backend!");
  }
};

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add Product</h2>

      <label htmlFor="productId">Product ID</label>
      <input id="productId" name="productId" type="text"
        placeholder="Enter product ID" required />

      <label htmlFor="productName">Product Name</label>
      <input id="productName" name="productName" type="text"
        placeholder="Enter product name" required />

      <label htmlFor="category">Category</label>
      <input id="category" name="category" type="text"
        placeholder="Enter category" required />

      <label htmlFor="price">Unit Price (₹)</label>
      <input id="price" name="price" type="number"
        min="0" step="0.01" placeholder="Enter unit price" required />

      <label htmlFor="quantity">Quantity</label>
      <input id="quantity" name="quantity" type="number"
        min="0" step="1" placeholder="Enter quantity" required />

      <button type="submit">Add Product</button>
      <button type="reset">Clear</button>
    </form>
  );
}

export default ProductForm;