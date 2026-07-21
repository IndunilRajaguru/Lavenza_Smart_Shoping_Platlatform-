import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Edit, Trash2, Search, RefreshCw } from "lucide-react";

export default function ProductDashboard() {
  const API = "http://localhost/Lavenza_Final/backend/admin/";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(API + "get_products.php");
      const data = await response.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Product fetch error:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const formData = new FormData();
      formData.append("productId", id);

      const response = await fetch(API + "delete_product.php", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      alert(result.message);

      if (result.success) {
        fetchProducts();
      }
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  const filteredProducts = products.filter((item) => {
    return (
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.brand?.toLowerCase().includes(search.toLowerCase()) ||
      item.categoryName?.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div style={{ padding: "30px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1>Products</h1>

        <Link
          to="/admin/products/add"
          style={{
            textDecoration: "none",
            background: "#2563eb",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "0 10px",
            flex: 1,
          }}
        >
          <Search size={18} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              padding: "10px",
              width: "100%",
            }}
          />
        </div>

        <button
          onClick={fetchProducts}
          style={{
            border: "none",
            background: "#16a34a",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {loading ? (
        <h3>Loading Products...</h3>
      ) : (        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f5f5f5",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "12px" }}>Image</th>
              <th style={{ padding: "12px" }}>Product</th>
              <th style={{ padding: "12px" }}>Brand</th>
              <th style={{ padding: "12px" }}>Category</th>
              <th style={{ padding: "12px" }}>Size</th>
              <th style={{ padding: "12px" }}>Color</th>
              <th style={{ padding: "12px" }}>Stock</th>
              <th style={{ padding: "12px" }}>Price</th>
              <th style={{ padding: "12px" }}>Status</th>
              <th style={{ padding: "12px", textAlign: "center" }}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td
                  colSpan="10"
                  style={{
                    textAlign: "center",
                    padding: "25px",
                  }}
                >
                  No Products Found
                </td>
              </tr>
            ) : (
              filteredProducts.map((item) => (
                <tr
                  key={item.productId}
                  style={{
                    borderTop: "1px solid #eee",
                  }}
                >
                  <td style={{ padding: "10px" }}>
                    <img
                      src={
                        item.image
                          ? API.replace("/admin/", "/uploads/") + item.image
                          : "https://via.placeholder.com/60"
                      }
                      alt={item.name}
                      width="60"
                      height="60"
                      style={{
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </td>

                  <td style={{ padding: "10px" }}>
                    {item.name}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {item.brand}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {item.categoryName}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {item.size}
                  </td>

                  <td style={{ padding: "10px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          width: "18px",
                          height: "18px",
                          borderRadius: "50%",
                          background: item.color,
                          border: "1px solid #999",
                        }}
                      ></div>

                      {item.color}
                    </div>
                  </td>

                  <td style={{ padding: "10px" }}>
                    {item.stockQty}
                  </td>

                  <td style={{ padding: "10px" }}>
                    Rs. {item.price}
                  </td>

                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        background:
                          item.status === "Active"
                            ? "#dcfce7"
                            : "#fee2e2",
                        color:
                          item.status === "Active"
                            ? "#166534"
                            : "#991b1b",
                        padding: "5px 10px",
                        borderRadius: "20px",
                        fontSize: "13px",
                      }}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td
                    style={{
                      padding: "10px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "10px",
                      }}
                    >
                      <Link
                        to={`/admin/products/edit/${item.productId}`}
                        style={{
                          color: "#2563eb",
                        }}
                      >
                        <Edit size={20} />
                      </Link>

                      <button
                        onClick={() =>
                          handleDelete(item.productId)
                        }
                        style={{
                          border: "none",
                          background: "transparent",
                          color: "#dc2626",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
                      </tbody>
        </table>
      )}
    </div>
  );
}