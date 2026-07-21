import React from "react";
import "../css/trackorder.css";

function TrackOrder() {


    return (

        <div className="track-order">

            <h1>Track Order</h1>

            <div className="order-box">

                <h2>Order #1001</h2>

                <div className="timeline">

                    <div className="step active">
                        <h3>Order Placed</h3>
                        <p>Your order has been received</p>
                    </div>


                   

                    <div className="step">
                        <h3>Shipped</h3>
                        <p>Your order is on the way</p>
                    </div>


                   


                    <div className="step">
                        <h3>Delivered</h3>
                        <p>Your order has been delivered</p>
                    </div>


                </div>

            </div>

        </div>

    );

}

export default TrackOrder;