import React, { useState, useEffect } from 'react';

export default function LowStockAlerts() {

  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    fetch('http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_inventory.php')
      .then(res => res.json())
      .then(data => {

        if(data.success){

          // Low Stock සහ Out of Stock විතරක් filter කරනවා
          const filtered = data.inventory.filter(
            item => item.status === "Low Stock" || item.status === "Out of Stock"
          );

          setAlerts(filtered);

        }else{

          console.error(data.message);
          setAlerts([]);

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
        <h3>Loading alerts...</h3>
      </div>
    );

  }


  return (
    <div style={{ marginLeft: '260px', padding: '40px', backgroundColor: '#F8F7FA', minHeight: '100vh' }}>

      <h2 style={{ marginBottom: '10px', color: '#1A1625' }}>Low Stock Alerts</h2>

      <p style={{ color: '#777', marginBottom: '30px' }}>
        Products that need restocking soon
      </p>


      {alerts.length === 0 ? (

        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '50px',
            textAlign: 'center',
            color: '#28A745'
          }}
        >
          ✅ All products are well stocked. No alerts right now.
        </div>

      ) : (

        <div style={{ display: 'grid', gap: '15px' }}>

          {alerts.map(item => (

            <div
              key={item.id}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                padding: '20px 25px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderLeft:
                  item.status === "Out of Stock"
                    ? '5px solid #FF4D4F'
                    : '5px solid #FFA726'
              }}
            >

              <div>

                <div style={{ fontWeight: 'bold', color: '#1A1625', marginBottom: '4px' }}>
                  {item.product_name}
                </div>

                <div style={{ color: '#999', fontSize: '13px' }}>
                  SKU: LNV-{item.productId} &nbsp;|&nbsp; Last updated: {item.lastUpdated}
                </div>

              </div>


              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>

                <div style={{ textAlign: 'right' }}>

                  <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#1A1625' }}>
                    {item.stock}
                  </div>

                  <div style={{ fontSize: '12px', color: '#999' }}>units left</div>

                </div>


                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor: item.status === "Out of Stock" ? '#FFF5F5' : '#FFF8E5',
                    color: item.status === "Out of Stock" ? '#FF4D4F' : '#E65100'
                  }}
                >
                  {item.status}
                </span>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}