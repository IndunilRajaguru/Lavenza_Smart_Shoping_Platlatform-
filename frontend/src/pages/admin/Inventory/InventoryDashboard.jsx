import React, { useState, useEffect } from 'react';

export default function InventoryDashboard() {

  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    fetch('http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_inventory.php')
      .then(res => res.json())
      .then(data => {

        if(data.success){

          setInventory(data.inventory);

        }else{

          console.error(data.message);
          setInventory([]);

        }

        setLoading(false);

      })
      .catch(err => {

        console.error(err);
        setLoading(false);

      });

  }, []);


  if(loading){

    return (
      <div style={{ marginLeft: '260px', padding: '40px' }}>
        <h3>Loading inventory...</h3>
      </div>
    );

  }


  return (
    <div style={{ marginLeft: '260px', padding: '40px', backgroundColor: '#F8F7FA', minHeight: '100vh' }}>
      <h2 style={{ marginBottom: '30px', color: '#1A1625' }}>Inventory Overview</h2>

      <div style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '25px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #F0F0F5', color: '#777' }}>
              <th style={{ padding: '15px' }}>Product</th>
              <th style={{ padding: '15px' }}>SKU</th>
              <th style={{ padding: '15px' }}>Stock</th>
              <th style={{ padding: '15px' }}>Status</th>
            </tr>
          </thead>
          <tbody>

            {inventory.map(i => (

              <tr key={i.id} style={{ borderBottom: '1px solid #F0F0F5' }}>

                <td style={{ padding: '15px', fontWeight: '500' }}>
                  {i.product_name}
                  {(i.size || i.color) && (
                    <span style={{ color: '#999', fontWeight: 'normal' }}>
                      {' '}({i.size}{i.size && i.color ? '/' : ''}{i.color})
                    </span>
                  )}
                </td>

                <td style={{ padding: '15px' }}>LNV-{i.productId}</td>

                <td style={{ padding: '15px' }}>{i.stock} Left</td>

                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold',
                    backgroundColor:
                      i.status === 'Out of Stock' ? '#FFF5F5' :
                      i.status === 'Low Stock' ? '#FFF8E5' : '#E6FFED',
                    color:
                      i.status === 'Out of Stock' ? '#FF4D4F' :
                      i.status === 'Low Stock' ? '#E65100' : '#28A745'
                  }}>
                    {i.status}
                  </span>
                </td>

              </tr>

            ))}

            {inventory.length === 0 && (

              <tr>
                <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#999' }}>
                  No inventory records found.
                </td>
              </tr>

            )}

          </tbody>
        </table>
      </div>
    </div>
  );

}