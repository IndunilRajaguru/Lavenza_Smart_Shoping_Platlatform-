import React, { useState, useEffect } from 'react';

export default function Collections() {

  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);


  // Load all collections (categories)
  useEffect(() => {

    fetch('http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_collections.php')
      .then(res => res.json())
      .then(data => {

        if(data.success){

          setCollections(data.collections);

        }else{

          console.error(data.message);
          setCollections([]);

        }

        setLoading(false);

      })
      .catch(err => {

        console.error(err);
        setLoading(false);

      });

  }, []);


  // Load products for a selected category
  const openCollection = (category) => {

    setSelectedCategory(category);
    setProductsLoading(true);

    fetch(`http://localhost/lavenza_backend/Lavenza_admin/admin_backend/get_products_by_category.php?categoryId=${category.categoryId}`)
      .then(res => res.json())
      .then(data => {

        if(data.success){

          setProducts(data.products);

        }else{

          console.error(data.message);
          setProducts([]);

        }

        setProductsLoading(false);

      })
      .catch(err => {

        console.error(err);
        setProductsLoading(false);

      });

  };


  const closeCollection = () => {

    setSelectedCategory(null);
    setProducts([]);

  };


  if(loading){

    return (
      <div style={{ marginLeft: '260px', padding: '40px' }}>
        <h3>Loading collections...</h3>
      </div>
    );

  }


  return (
    <div style={{ marginLeft: '260px', padding: '40px', backgroundColor: '#F8F7FA', minHeight: '100vh' }}>


      {!selectedCategory ? (

        <>

          <h2 style={{ marginBottom: '10px', color: '#1A1625' }}>Collections</h2>

          <p style={{ color: '#777', marginBottom: '30px' }}>
            Browse products by category
          </p>


          {collections.length === 0 ? (

            <div style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '50px', textAlign: 'center', color: '#999' }}>
              No categories found.
            </div>

          ) : (

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '20px'
              }}
            >

              {collections.map(cat => (

                <div
                  key={cat.categoryId}
                  onClick={() => openCollection(cat)}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    padding: '30px 20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    transition: 'transform 0.15s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >

                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: '#F3E8FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 15px',
                      fontSize: '24px',
                      color: '#A83279'
                    }}
                  >
                    👗
                  </div>

                  <div style={{ fontWeight: 'bold', color: '#1A1625', marginBottom: '5px' }}>
                    {cat.categoryName}
                  </div>

                  <div style={{ color: '#999', fontSize: '13px' }}>
                    {cat.productCount} {cat.productCount == 1 ? 'item' : 'items'}
                  </div>

                </div>

              ))}

            </div>

          )}

        </>

      ) : (

        <>

          <button
            onClick={closeCollection}
            style={{
              background: 'none',
              border: 'none',
              color: '#A83279',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '20px',
              fontSize: '14px'
            }}
          >
            ← Back to Collections
          </button>

          <h2 style={{ marginBottom: '30px', color: '#1A1625' }}>
            {selectedCategory.categoryName}
          </h2>


          {productsLoading ? (

            <p>Loading products...</p>

          ) : products.length === 0 ? (

            <div style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '50px', textAlign: 'center', color: '#999' }}>
              No products in this category yet.
            </div>

          ) : (

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '20px'
              }}
            >

              {products.map(p => (

                <div
                  key={p.productId}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    padding: '15px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}
                >

                  <div
                    style={{
                      width: '100%',
                      height: '160px',
                      borderRadius: '8px',
                      backgroundColor: '#f0f0f0',
                      marginBottom: '10px',
                      overflow: 'hidden'
                    }}
                  >
                    {p.image && (
                      <img
                        src={`http://localhost/lavenza_backend/Lavenza_admin/admin_backend/uploads/${p.image}`}
                        alt={p.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    )}
                  </div>

                  <div style={{ fontWeight: 'bold', color: '#1A1625', fontSize: '14px' }}>
                    {p.name}
                  </div>

                  <div style={{ color: '#A83279', fontWeight: 'bold', marginTop: '5px' }}>
                    Rs. {p.price}
                  </div>

                  <div style={{ color: '#999', fontSize: '12px', marginTop: '3px' }}>
                    Stock: {p.stockQty}
                  </div>

                </div>

              ))}

            </div>

          )}

        </>

      )}

    </div>

  );

}