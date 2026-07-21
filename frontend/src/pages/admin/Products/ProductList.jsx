import React, { useState, useEffect } from "react";
import { Search, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("");

  useEffect(() => {
    fetch("http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_categories.php")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));

    handleSearch();
  }, []);

  const handleSearch = () => {
    fetch(
      `http://localhost/lavenza_backend/Lavenza_admin/admin_backend/search_products.php?q=${encodeURIComponent(
        query
      )}&category=${catFilter}`
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    fetch("http://localhost/lavenza_backend/Lavenza_admin/admin_backend/delete_product.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId: id,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("Product deleted successfully");
          handleSearch();
        } else {
          alert(data.message);
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div
      style={{
        marginLeft: "260px",
        padding: "40px",
        backgroundColor: "#F8F7FA",
        minHeight: "100vh",
      }}
    >
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ margin: 0, color: "#1A1625" }}>
          Product Search & Filters
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "25px",
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <div
          style={{
            flex: 2,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            border: "1px solid #E2E2E9",
            padding: "0 15px",
            borderRadius: "8px",
          }}
        >
          <Search size={18} color="#888" />

          <input
            type="text"
            placeholder="Search by Product Name or SKU..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 0",
              border: "none",
              outline: "none",
            }}
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #E2E2E9",
            backgroundColor: "#fff",
          }}
        >
          <option value="">All Categories</option>

          {categories.map((c) => (
            <option
              key={c.categoryId}
              value={c.categoryId}
            >
              {c.categoryName}
            </option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          style={{
            backgroundColor: "#A83279",
            color: "#fff",
            padding: "0 25px",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Apply Filter
        </button>
      </div>
            <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#F1F0F5",
                textAlign: "left",
                color: "#555",
              }}
            >
              <th style={{ padding: "15px" }}>SKU</th>
              <th style={{ padding: "15px" }}>Product Name</th>
              <th style={{ padding: "15px" }}>Category</th>
              <th style={{ padding: "15px" }}>Price</th>
              <th style={{ padding: "15px" }}>Stock</th>
              <th style={{ padding: "15px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    padding: "30px",
                    textAlign: "center",
                    color: "#999",
                  }}
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr
                  key={p.productId}
                  style={{
                    borderBottom: "1px solid #F0F0F5",
                  }}
                >
                  <td
                    style={{
                      padding: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    LNV-{p.productId}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {p.name}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {p.categoryName}
                  </td>

                  <td
                    style={{
                      padding: "15px",
                      color: "#A83279",
                      fontWeight: "bold",
                    }}
                  >
                    Rs. {p.price}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {p.stockQty}
                  </td>

                  <td style={{ padding: "15px" }}>
                    <div
                      style={{
                        display: "flex",
                        gap: "15px",
                        alignItems: "center",
                      }}
                    >
                      <Link
                        to={`/products/edit/${p.productId}`}
                      >
                        <Edit
                          size={18}
                          color="#63489A"
                          style={{
                            cursor: "pointer",
                          }}
                        />
                      </Link>

                      <Trash2
                        size={18}
                        color="#FF4D4F"
                        style={{
                          cursor: "pointer",
                        }}
                        onClick={() =>
                          handleDelete(p.productId)
                        }
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}