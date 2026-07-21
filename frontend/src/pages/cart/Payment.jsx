import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/payment.css";

function Payment() {

    const navigate = useNavigate();
    return (
        <div className="payment">

            <h1>Payment</h1>

            <div className="payment-container">

                {/* Left Side */}
                <div className="payment-details">

                    <h2>Payment Method</h2>

                    <label>
                        <input type="radio" name="payment" defaultChecked />
                        Credit / Debit Card
                    </label>

                    <label>
                        <input type="radio" name="payment" />
                        Bank Transfer
                    </label>

                    <label>
                        <input type="radio" name="payment" />
                        Cash on Delivery
                    </label>

                    <h2>Card Details</h2>

                    <input
                        type="text"
                        placeholder="Card Holder Name"
                    />

                    <input
                        type="text"
                        placeholder="Card Number"
                    />

                    <div className="card-inputs">

                        <input
                            type="text"
                            placeholder="MM / YY"
                        />

                        <input
                            type="password"
                            placeholder="CVV"
                        />

                    </div>

                </div>

                {/* Right Side */}
                <div className="payment-summary">

                    <h2>Order Summary</h2>

                    <table className="summary-table">

                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Amount</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Lavender Floral Dress</td>
                                <td>Rs.1699</td>
                            </tr>

                            <tr>
                                <td>Pink Party Dress</td>
                                <td>Rs.1599</td>
                            </tr>

                            <tr>
                                <td>Subtotal</td>
                                <td>Rs.3298</td>
                            </tr>

                            <tr>
                                <td>Delivery Fee</td>
                                <td>Rs.250</td>
                            </tr>

                            <tr className="total-row">
                                <td><b>Total</b></td>
                                <td><b>Rs.3548</b></td>
                            </tr>

                        </tbody>

                    </table>

                    <button className="place-order-btn"onClick={() => navigate("/myorders")}>
                        Place Order
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Payment;