import React, { useState, useEffect } from 'react';
import { Server, Database, Activity } from 'lucide-react';

export default function DatabaseOverview() {
  const [stats, setStats] = useState({ products: 0, categories: 0 });

  useEffect(() => {
    fetch('http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_db_stats.php')
      .then(res => res.json())
      .then(data => setStats({
        products: data.total_products,
        categories: data.active_categories
      }))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ marginLeft: '260px', padding: '40px', backgroundColor: '#F8F7FA', minHeight: '100vh' }}>
      <h2 style={{ marginBottom: '30px' }}>Lavenza Admin Dashboard</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px', marginBottom: '40px' }}>
        <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
          <div style={{ backgroundColor: '#F0E6FF', padding: '15px', borderRadius: '10px', color: '#63489A' }}><Database size={24} /></div>
          <div><h3 style={{ margin: 0 }}>{stats.products}</h3><span style={{ color: '#888', fontSize: '13px' }}>Total Products</span></div>
        </div>
        <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
          <div style={{ backgroundColor: '#EFAFD4', padding: '15px', borderRadius: '10px', color: '#A83279' }}><Server size={24} /></div>
          <div><h3 style={{ margin: 0 }}>{stats.categories}</h3><span style={{ color: '#888', fontSize: '13px' }}>Active Categories</span></div>
        </div>
        <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
          <div style={{ backgroundColor: '#E6FFED', padding: '15px', borderRadius: '10px', color: '#28A745' }}><Activity size={24} /></div>
          <div><h3 style={{ margin: 0 }}>Connected</h3><span style={{ color: '#888', fontSize: '13px' }}>MariaDB Server Status</span></div>
        </div>
      </div>
    </div>
  );
}