import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/myorders.css";
import banner from "../assets/images/MyOrder.png";
import dress1 from "../assets/images/Dress01.jpg";
import dress2 from "../assets/images/Dress02.webp";
import dress3 from "../assets/images/Dress03.jpeg";
import dress4 from "../assets/images/Dress04.jpeg";

function MyOrders() {

  const navigate = useNavigate();
const orders = [
  {
    id: 1003,
    product: "Elegant Dress",
    date: "20 May 2024",
    items: 2,
    size: "M",
    color: "Lavender",
    total: 3548,
    payment: "Paid",
    status: "Processing",
    image: dress1,
  },
  {
    id: 1002,
    product: "Royal Dress",
    date: "18 May 2024",
    items: 1,
    size: "L",
    color: "Purple",
    total: 2199,
    payment: "Paid",
    status: "Shipped",
    image: dress2,
  },
     {
    id: 1001,
    product: "Classic Dress",
    date: "15 May 2024",
    size: "S",
    color: "Pink",
    quantity: 3,
    total: 5250,
    payment: "Paid",
    status: "Delivered",
    image: dress1,
  },
   {
    id: 1000,
    product: "Party Dress",
    date: "10 May 2024",
    size: "XL",
    color: "Black",
    quantity: 1,
    total: 1799,
    payment: "Paid",
    status: "Cancelled",
    image: dress2,
  },
];
  

  return (
    <div className="myorders-page">

      {/* Banner */}
      <div
  className="banner"
  style={{ backgroundImage: `url(${banner})` }}
>
  <div className="banner-overlay">
    <h1>My Orders</h1>
  </div>
</div>

      <div className="orders-wrapper">

        {orders.map((order) => (
          <div className="order-row" key={order.id}>

            <div className="left">

              <img
                src={order.image}
                alt="dress"
                className="product-image"
              />

              <div>

                <h3>Order #ORD{order.id}</h3>

                <p>
                  {order.date} • {order.items} Items
                </p>

              </div>

            </div>

            <div className="price">
              Rs {order.total}
            </div>

            <div className={`status ${order.status.toLowerCase()}`}>
              {order.status}
            </div>

            <button
              className="details-btn"
              onClick={() => navigate(`/orderdetails/${order.id}`)}>
              View Details
              </button>

             

          </div>
        ))}
        <button 
    className="track-btn"
    onClick={() => navigate("/track-order")}
>
    Track Order
</button>

      </div>

    </div>
  );
}

export default MyOrders;