import React from "react";

function CartItem({
  id,
  image,
  name,
  price,
  size,
  color,
  quantity,
  increase,
  decrease,
  removeItem
}) {

return (
    <div className="cart-item">

        <div className="product-info">

            <img 
                src={image}
                alt={name}
                className="product-image"
            />

            <div className="product-details">

                <h3>{name}</h3>

                <p>
                    Size: {size}
                </p>

                <p>
                    Color: {color}
                </p>

            </div>

        </div>


        <div className="price">
            Rs. {price.toLocaleString()}
        </div>


        <div className="quantity">

            <button onClick={() => decrease(id)}>
                -
            </button>

            <span>{quantity}</span>

            <button onClick={() => increase(id)}>
                +
            </button>

        </div>


        <div className="item-total">
            Rs. {(price * quantity).toLocaleString()}
        </div>


        <button 
        className="remove-btn"
        onClick={() => removeItem(id)}
        >
        🗑️
        </button>


    </div>
);

}

export default CartItem;