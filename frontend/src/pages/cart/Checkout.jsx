import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/checkout.css";

import banner from "../assets/images/CheckOut.png";

function Checkout() {

    const navigate = useNavigate();

    return (

        <div className="checkout">

            {/* Banner */}

            <div className="checkout-banner">

                <img src={banner} alt="Checkout Banner" />

                <div className="banner-content">

                    <h1>Checkout</h1>

                    

                    <div className="checkout-steps">

                        <div className="step completed">
                            <div className="circle">1</div>
                            <p>Cart</p>
                        </div>

                        <div className="line"></div>

                        <div className="step active">
                            <div className="circle">2</div>
                            <p>Checkout</p>
                        </div>

                        <div className="line"></div>

                        <div className="step">
                            <div className="circle">3</div>
                            <p>Payment</p>
                        </div>

                    </div>

                </div>

            </div>

            <div className="checkout-container">

                {/* Delivery Information */}

                <div className="billing">

                    <h2>Delivery Information</h2>

                    <div className="row">

                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Ananya Perera"
                            />
                        </div>

                        <div className="input-group">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                placeholder="0712345678"
                            />
                        </div>

                    </div>

                    <div className="input-group">
                        <label>Address</label>
                        <input
                            type="text"
                            placeholder="No.123, Park Road, Colombo 07"
                        />
                    </div>

                    <div className="row">

                        <div className="input-group">
                            <label>City</label>

                            <select>
                                <option>Colombo</option>
                                <option>Kandy</option>
                                <option>Galle</option>
                            </select>

                        </div>

                        <div className="input-group">
                            <label>Postal Code</label>
                            <input
                                type="text"
                                placeholder="00700"
                            />
                        </div>

                    </div>

                </div>

                {/* Order Summary */}

<div className="summary">

    <h2>Order Summary</h2>

    {/* Product 1 */}
    <div className="product">

        <div className="product-img"></div>

        <div className="product-details">
            <h4>Lavender Floral Midi Dress</h4>
            <p>Size : M | Qty : 1</p>

            <span className="product-price">
                Rs 1,699
            </span>
        </div>

    </div>


    {/* Product 2 */}
    <div className="product">

        <div className="product-img"></div>

        <div className="product-details">
            <h4>Dusty Pink Wrap Dress</h4>
            <p>Size : S | Qty : 1</p>

            <span className="product-price">
                Rs 1,599
            </span>
        </div>

    </div>


    <div className="price-row">
        <p>Subtotal</p>
        <span>Rs 3,298</span>
    </div>

    <div className="price-row">
        <p>Delivery Fee</p>
        <span>Rs 250</span>
    </div>


    <div className="total">
        <h3>Total</h3>
        <h2>Rs 3,548</h2>
    </div>


    <button
        className="payment-btn"
        onClick={() => navigate("/payment")}
    >
        Continue to Payment
    </button>

</div>
            </div>
</div>
        
    );
}

export default Checkout;
