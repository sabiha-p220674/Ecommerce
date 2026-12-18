import axios from 'axios';
import dayjs from 'dayjs';
import {formatMoney} from '../../utils/money';
import {DeliveryOptions} from './DeliveryOptions';
export function OrderSummary({cart, deliveryOptions, loadCart}) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItems) => {
                const selectedDeliveryOption = deliveryOptions
                    .find((deliveryOption) => {
                        return deliveryOption.id === cartItems.deliveryOptionId;
                    });

                const deleteCartItems = async () => {
                    await axios.delete(`/api/cart-items/${cartItems.productId}`);
                    await loadCart();
                }; 
                return (
                    <div key={cartItems.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}

                        </div>

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItems.product.image} />
                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cartItems.product.name}
                                </div>
                                <div className="product-price">
                                    {formatMoney(cartItems.product.priceCents)}
                                </div>
                                <div className="product-quantity">
                                    <span>
                                        Quantity: <span className="quantity-label">
                                            {cartItems.quantity}</span>
                                    </span>
                                    <span className="update-quantity-link link-primary">
                                        Update
                                    </span>
                                    <span className="delete-quantity-link link-primary"
                                       onClick={deleteCartItems}>
                                        Delete
                                    </span>
                                </div>
                            </div>

                          <DeliveryOptions cartItems={cartItems} deliveryOptions={deliveryOptions}
                           loadCart = {loadCart}/>
                        </div>
                    </div>
                );
            })}

        </div>
    );
}