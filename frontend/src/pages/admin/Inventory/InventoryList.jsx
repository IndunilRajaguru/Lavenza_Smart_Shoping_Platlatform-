import React, { useEffect, useState } from "react";

export default function InventoryList() {

  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [newStockValue, setNewStockValue] = useState("");


  // Load inventory data
  const loadInventory = () => {

    setLoading(true);

    fetch("http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_inventory.php")
      .then((res) => res.json())
      .then((data) => {

        if(data.success){

          setInventory(data.inventory);

        }else{

          alert(data.message);

        }

        setLoading(false);

      })
      .catch((error) => {

        console.error(error);
        setLoading(false);

      });

  };


  useEffect(() => {

    loadInventory();

  }, []);


  // Start editing a row
  const startEdit = (item) => {

    setEditingId(item.id);
    setNewStockValue(item.stock);

  };


  // Save updated stock
  const saveStock = (productId) => {

    fetch("http://localhost/lavenza_backend/Lavenza_admin/admin_backend/update_stock.php", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        productId: productId,
        newStock: newStockValue
      })

    })
    .then((res) => res.json())

    .then((data) => {

      if(data.success){

        setEditingId(null);
        loadInventory(); // refresh table

      }else{

        alert(data.message);

      }

    })

    .catch((error) => {

      console.error(error);
      alert("Update failed");

    });

  };


  // Status badge colors
  const getStatusStyle = (status) => {

    if(status === "In Stock"){

      return { background: "#e6f7e9", color: "#2e7d32" };

    }else if(status === "Low Stock"){

      return { background: "#fff4e5", color: "#e65100" };

    }else{

      return { background: "#fdecea", color: "#c62828" };

    }

  };


  const lowStockCount = inventory.filter(
    (item) => item.status === "Low Stock" || item.status === "Out of Stock"
  ).length;


  if(loading){

    return <h3>Loading inventory...</h3>;

  }


  return (

    <div style={{ maxWidth: "1000px" }}>


      <h2 style={{ marginBottom: "10px", color: "#333" }}>
        Inventory Management
      </h2>


      {lowStockCount > 0 && (

        <div
          style={{
            background: "#fff4e5",
            color: "#e65100",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontWeight: "bold"
          }}
        >
          ⚠️ {lowStockCount} product(s) low on stock or out of stock
        </div>

      )}


      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "20px",
          overflowX: "auto"
        }}
      >

        <table style={{ width: "100%", borderCollapse: "collapse" }}>

          <thead>

            <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>

              <th style={{ padding: "10px" }}>Product</th>
              <th style={{ padding: "10px" }}>Stock</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Last Updated</th>
              <th style={{ padding: "10px" }}>Action</th>

            </tr>

          </thead>

          <tbody>

            {inventory.map((item) => (

              <tr key={item.id} style={{ borderBottom: "1px solid #f0f0f0" }}>

                <td style={{ padding: "10px" }}>{item.product_name}</td>

                <td style={{ padding: "10px" }}>

                  {editingId === item.id ? (

                    <input
                      type="number"
                      value={newStockValue}
                      onChange={(e) => setNewStockValue(e.target.value)}
                      style={{
                        width: "70px",
                        padding: "6px",
                        border: "1px solid #ddd",
                        borderRadius: "6px"
                      }}
                    />

                  ) : (

                    item.stock

                  )}

                </td>

                <td style={{ padding: "10px" }}>

                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "bold",
                      ...getStatusStyle(item.status)
                    }}
                  >
                    {item.status}
                  </span>

                </td>

                <td style={{ padding: "10px", color: "#666", fontSize: "13px" }}>
                  {item.lastUpdated}
                </td>

                <td style={{ padding: "10px" }}>

                  {editingId === item.id ? (

                    <>
                      <button
                        onClick={() => saveStock(item.productId)}
                        style={{
                          background: "#A83279",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          marginRight: "6px",
                          cursor: "pointer"
                        }}
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setEditingId(null)}
                        style={{
                          background: "#eee",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          cursor: "pointer"
                        }}
                      >
                        Cancel
                      </button>
                    </>

                  ) : (

                    <button
                      onClick={() => startEdit(item)}
                      style={{
                        background: "#f5f5f5",
                        border: "1px solid #ddd",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer"
                      }}
                    >
                      Update Stock
                    </button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}