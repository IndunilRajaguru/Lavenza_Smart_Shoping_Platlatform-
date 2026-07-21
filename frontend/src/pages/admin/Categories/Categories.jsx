import React, { useState, useEffect } from "react";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = () => {
    fetch("http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_categories.php")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  };

  const handleAdd = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("categoryName", name);

    fetch("http://localhost/lavenza_backend/Lavenza_admin/admin_backend/add_category.php", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);

        if (data.success) {
          setName("");
          fetchCategories();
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
      <h2>Category Management</h2>

      <p
        style={{
          color: "#888",
          marginBottom: "25px",
        }}
      >
        Manage your product categories.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: "30px",
        }}
      >
        {/* Add Category */}
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>Add Category</h3>

          <form onSubmit={handleAdd}>
            <input
              type="text"
              placeholder="Category Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "20px",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
            />

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#A83279",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Add Category
            </button>
          </form>
        </div>

        {/* Category Table */}
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>Available Categories</h3>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#F5F5F5",
                }}
              >
                <th style={{ padding: "12px" }}>ID</th>
                <th style={{ padding: "12px" }}>Category Name</th>
              </tr>
            </thead>

            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td
                    colSpan="2"
                    style={{
                      textAlign: "center",
                      padding: "20px",
                    }}
                  >
                    No Categories Found
                  </td>
                </tr>
              ) : (
                categories.map((c) => (
                  <tr key={c.categoryId}>
                    <td style={{ padding: "12px" }}>
                      {c.categoryId}
                    </td>

                    <td style={{ padding: "12px" }}>
                      {c.categoryName}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}