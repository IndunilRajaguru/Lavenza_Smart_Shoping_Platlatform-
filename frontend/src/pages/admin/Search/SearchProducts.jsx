import React, { useState } from 'react';

export default function SearchProducts() {

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);


  const handleSearch = (e) => {

    e.preventDefault();

    if(query.trim() === "") return;

    setLoading(true);
    setSearched(true);

    fetch(`http://localhost/lavenza_backend/Lavenza_admin/admin_backend/search_products.php?q=${encodeURIComponent(query)}`)
      .then(res => res.json())
      .then(data => {

        if(data.success){

          setResults(data.products);

        }else{

          setResults([]);

        }

        setLoading(false);

      })
      .catch(err => {

        console.error(err);
        setLoading(false);

      });

  };


  return (
    <div style={{ marginLeft: '260px', padding: '40px', backgroundColor: '#F8F7FA', minHeight: '100vh' }}>

      <h2 style={{ marginBottom: '10px', color: '#1A1625' }}>Search Products</h2>
      <p style={{ color: '#777', marginBottom: '30px' }}>
        Search by product name, brand, or category
      </p>


      <form
        onSubmit={handleSearch}
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '30px'
        }}
      >

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., Floral Dress, Lavenza, Party Wear..."
          style={{
            flex: 1,
            padding: '14px 18px',
            borderRadius: '8px',
            border: '1px solid #E2E2E9',
            fontSize: '14px'
          }}
        />

        <button
          type="submit"
          style={{
            padding: '14px 30px',
            backgroundColor: '#A83279',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Search
        </button>

      </form>


      {loading && <p>Searching...</p>}


      {!loading && searched && (

        <p style={{ color: '#777', marginBottom: '20px' }}>
          {results.length} result{results.length !== 1 ? 's' : ''} found for "{query}"
        </p>

      )}


      {!loading && searched && results.length === 0 && (

        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '50px',
            textAlign: 'center',
            color: '#999'
          }}
        >
          No products matched your search. Try a different keyword.
        </div>

      )}


      {!loading && results.length > 0 && (

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px'
          }}
        >

          {results.map(p => (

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
                    src={`http://localhost/lavenza_backend/uploads/${p.image}`}
                    alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
              </div>

              <div style={{ fontWeight: 'bold', color: '#1A1625', fontSize: '14px' }}>
                {p.name}
              </div>

              {p.categoryName && (
                <div style={{ color: '#A83279', fontSize: '12px', marginTop: '2px' }}>
                  {p.categoryName}
                </div>
              )}

              <div style={{ color: '#333', fontWeight: 'bold', marginTop: '5px' }}>
                Rs. {p.price}
              </div>

              <div style={{ color: '#999', fontSize: '12px', marginTop: '3px' }}>
                Stock: {p.stockQty}
              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}