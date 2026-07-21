import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import "../css/cart.css";

import Dress01 from "../assets/images/Dress01.jpg";
import Dress02 from "../assets/images/Dress02.webp";
import Banner from "../assets/images/banner.jpeg";


function Cart() {

  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([

    {
      id: 1,
      image: Dress01,
      name: "Elegant Dress",
      price: 5000,
      size: "M",
      color: "Purple",
      quantity: 1
    },

    {
      id: 2,
      image: Dress02,
      name: "Royal Dress",
      price: 7500,
      size: "L",
      color: "Black",
      quantity: 1
    }

  ]);


  // Increase Quantity
  const increase = (id) => {

    setCartItems(

      cartItems.map((item) =>

        item.id === id

          ? {
              ...item,
              quantity: item.quantity + 1
            }

          : item

      )

    );

  };


  // Decrease Quantity
  const decrease = (id) => {

    setCartItems(

      cartItems.map((item) =>

        item.id === id && item.quantity > 1

          ? {
              ...item,
              quantity: item.quantity - 1
            }

          : item

      )

    );

  };


  // Remove Item
  const removeItem = (id) => {

    setCartItems(

      cartItems.filter((item) => item.id !== id)

    );

  };


  // Total Price
  const totalPrice = cartItems.reduce(

    (total, item) => total + (item.price * item.quantity),

    0

  );


  return (

    
<div>
<div className="cart-banner">

    <img
        src={Banner}
        alt="Shopping Cart Banner"
        className="banner-img"
    />
    <div className="banner-dark"></div>
    <div className="banner-overlay">

    <h1>Shopping Cart</h1>

    <div className="breadcrumb">
        <span>Home</span>
        <span>&gt;</span>
        <span>Cart</span>
       
    </div>

</div>

</div>
<div className="cart">


<div className="cart-container">


<div className="cart-left">


<div className="cart-header">

<div>Product</div>
<div>Price</div>
<div>Quantity</div>
<div>Total</div>

</div>





{
cartItems.map((item)=>(

<CartItem

key={item.id}

id={item.id}

image={item.image}

name={item.name}

price={item.price}

size={item.size}

color={item.color}

quantity={item.quantity}

increase={increase}

decrease={decrease}

removeItem={removeItem}

/>

))
}



</div>






<div className="cart-right">

    <h2>
        Cart Summary
    </h2>


    <div className="summary">

        <p>
            Subtotal ({cartItems.length} items)
        </p>

        <p>
            Rs. {totalPrice.toLocaleString()}
        </p>

    </div>



    <div className="summary">

        <p>
            Delivery Fee
        </p>

        <p>
            Rs. 250
        </p>

    </div>



    <hr />


    <div className="summary total">

        <h3>
            Total
        </h3>

        <h3>
            Rs. {(totalPrice + 250).toLocaleString()}
        </h3>

    </div>



    <button
        className="checkout-btn"
        onClick={() => navigate("/checkout")}
    >
        🛍️ Proceed to Checkout
    </button>


</div>


</div>


</div>


</div>

);

}

export default Cart;