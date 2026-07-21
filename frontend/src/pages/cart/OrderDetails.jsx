import React from "react";
import { useParams } from "react-router-dom";
import "../css/orderdetails.css";

import dress1 from "../assets/images/Dress01.jpg";
import dress2 from "../assets/images/Dress02.webp";

function OrderDetails() {

    const { id } = useParams();

    const orders = [

        {
            id:1003,
            product:"Elegant Dress",
            date:"20 May 2024",
            size:"M",
            color:"Lavender",
            quantity:2,
            total:3548,
            payment:"Paid",
            status:"Processing",
            image:dress1
        },

        {
            id:1002,
            product:"Royal Dress",
            date:"18 May 2024",
            size:"L",
            color:"Purple",
            quantity:1,
            total:2199,
            payment:"Paid",
            status:"Shipped",
            image:dress2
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

    const order = orders.find((item) => item.id === Number(id));

    if(!order){

        return <h2>Order Not Found</h2>;

    }

    return(

        <div className="order-details">

            <h1>Order Details</h1>

            <div className="details-card">

                <img src={order.image} alt="" className="detail-image"/>

                <h2>{order.product}</h2>

                <p><b>Order ID :</b> ORD{order.id}</p>

                <p><b>Date :</b> {order.date}</p>

                <p><b>Size :</b> {order.size}</p>

                <p><b>Color :</b> {order.color}</p>

                <p><b>Quantity :</b> {order.quantity}</p>

                <p><b>Total :</b> Rs {order.total}</p>

                <p><b>Payment :</b> {order.payment}</p>

                <p><b>Status :</b> {order.status}</p>

            </div>

        </div>

    );

}

export default OrderDetails;