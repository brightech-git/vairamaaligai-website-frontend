import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Products.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faEye, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { CSVLink } from "react-csv";
import { useNavigate } from "react-router-dom"; // Import navigate hook

const Product = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("https://app.nkvairamaaligai.com/api/v1/admin/product/product-lists");
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error("❌ Error fetching products:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://app.nkvairamaaligai.com/api/v1/admin/product/${id}`);
      fetchProducts();
    } catch (error) {
      console.error("❌ Error deleting product:", error);
    }
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const displayedProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  // Navigate to the "Add Product" page
  const handleAddProduct = () => {
    navigate("/productmodel");
  };

  // Navigate to the "View All Products" page
  const handleViewAllProducts = () => {
    navigate("/products");
  };

  return (
    <div>
      <div className="actionsbuttons">
        <CSVLink data={filteredProducts} filename={"products.csv"}>
          <FontAwesomeIcon icon={faDownload} className="view-icon" />
        </CSVLink>
        <FontAwesomeIcon icon={faPlus} onClick={handleAddProduct} className="view-icon" />
        <FontAwesomeIcon icon={faEye} onClick={handleViewAllProducts} className="view-icon" />
      </div>

      <table border="1">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Product Price</th>
            <th>Product Weight</th>
            <th>Product Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {displayedProducts.length > 0 ? (
            displayedProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.productName}</td>
                <td>${product.productPrice}</td>
                <td>{product.productWeight}g</td>
                <td>
                  {product.productImage && product.productImage.imageByte ? (
                    <img
                      src={`data:${product.productImage.imageType};base64,${product.productImage.imageByte}`}
                      alt={product.productName}
                      width="50"
                      height="50"
                    />
                  ) : (
                    <img src="/placeholder.png" alt="placeholder" width="50" height="50" />
                  )}
                </td>

                <td>
                  <FontAwesomeIcon icon={faTrash} className="view-icon" onClick={() => handleDelete(product.id)} />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No products found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}>Prev</button>
        <h6>
          Page {currentPage} of {Math.ceil(filteredProducts.length / productsPerPage)}
        </h6>
        <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage >= Math.ceil(filteredProducts.length / productsPerPage)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Product;
