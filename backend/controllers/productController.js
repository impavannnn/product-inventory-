const db = require("../config/db");

const addProduct = async (req, res) => {
  const { productId, productName, category, price, quantity } = req.body;

  if (!productId?.trim() || !productName?.trim() || !category?.trim() ||
      price == null || price === "" || !Number.isFinite(Number(price)) ||
      Number(price) < 0 || quantity == null || quantity === "" ||
      !Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).json({ message: "Invalid product details" });
  }

  try {
    const sql = `INSERT INTO products
      (product_id, product_name, category, unit_price, quantity)
      VALUES (?, ?, ?, ?, ?)`;

    await db.execute(sql, [
      productId, productName, category, price, quantity
    ]);

    res.status(201).json({
      message: "Product stored successfully!"
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Product ID already exists!"
      });
    }

    console.error(error);
    res.status(500).json({
      message: "Failed to store product"
    });
  }
};

 
const getProducts = async (req, res) => {
  try {
    const [products] = await db.query("SELECT * FROM products");
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to retrieve products"
    });
  }
};
const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { productName, category, unitPrice, quantity } = req.body;

  try {
    const [result] = await db.query(
      "UPDATE products SET product_name=?, category=?, unit_price=?, quantity=? WHERE product_id=?",
      [productName, category, unitPrice, quantity, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update product" });
  }
};
const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      "DELETE FROM products WHERE product_id=?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete product" });
  }
};

module.exports = { addProduct, getProducts, updateProduct, deleteProduct };
 