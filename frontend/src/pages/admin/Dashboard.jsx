export default function Dashboard() {

  const cards = [
    {
      title: "Total Products",
      value: "120"
    },
    {
      title: "Categories",
      value: "15"
    },
    {
      title: "Orders",
      value: "85"
    },
    {
      title: "Low Stock",
      value: "8"
    }
  ];


  return (

    <div>

      <h1>
        Welcome to Lavenza Admin Dashboard
      </h1>


      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(4,1fr)",
          gap:"20px",
          marginTop:"30px"
        }}
      >

        {
          cards.map((card)=>(
            
            <div
              key={card.title}
              style={{
                background:"#fff",
                padding:"25px",
                borderRadius:"12px",
                boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
              }}
            >

              <h3>
                {card.title}
              </h3>

              <h1>
                {card.value}
              </h1>


            </div>

          ))
        }

      </div>


      <div
        style={{
          marginTop:"40px",
          background:"#fff",
          padding:"20px",
          borderRadius:"12px"
        }}
      >

        <h2>
          Recent Products
        </h2>


        <table width="100%">

          <thead>

            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
            </tr>

          </thead>


          <tbody>

            <tr>
              <td>Premium Shirt</td>
              <td>Men</td>
              <td>Rs.4500</td>
              <td>Available</td>
            </tr>


            <tr>
              <td>Summer Dress</td>
              <td>Women</td>
              <td>Rs.6500</td>
              <td>Available</td>
            </tr>


          </tbody>

        </table>


      </div>


    </div>

  );

}