 import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="app">
      <ProductForm onProductAdded={() => setRefresh(r => r + 1)} />
      <ProductTable refresh={refresh} />
    </div>
  );
}

export default App;