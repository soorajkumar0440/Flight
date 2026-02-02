import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiMinus, FiPlus, FiShoppingBag, FiArrowRight, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import AnimatedHeading from '../components/AnimatedHeading';
import './Cart.css';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);

    const handleCheckout = () => {
        setIsCheckingOut(true);
        // Simulate API call
        setTimeout(() => {
            setIsCheckingOut(false);
            setOrderComplete(true);
            clearCart();
        }, 2000);
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 200 || subtotal === 0 ? 0 : 15;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    return (
        <div className="cart">
            {/* Hero Section */}
            <section className="cart-hero">
                <div className="cart-hero-content container">
                    <AnimatedHeading as="h1" className="cart-hero-title">Shopping Cart</AnimatedHeading>
                    <p className="cart-hero-subtitle">
                        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
                    </p>
                </div>
            </section>

            {/* Cart Content */}
            <section className="cart-content section">
                <div className="container">
                    {orderComplete ? (
                        <div className="empty-cart order-success">
                            <FiCheckCircle className="empty-cart-icon success-icon" />
                            <AnimatedHeading className="text-glow-red">ORDER PLACED!</AnimatedHeading>
                            <p>Thank you for choosing AEROFLIGHT. Your gear is being prepped for liftoff.</p>
                            <Link to="/shop" className="btn btn-primary btn-modern-shopping">
                                <FiArrowLeft /> <span>RETRIEVE MORE GEAR</span>
                            </Link>
                        </div>
                    ) : cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <FiShoppingBag className="empty-cart-icon" />
                            <AnimatedHeading>Your cart is empty</AnimatedHeading>
                            <p>Add some items to get started!</p>
                            <Link to="/shop" className="btn btn-primary btn-modern-shopping">
                                <FiArrowLeft /> <span>CONTINUE SHOPPING</span>
                            </Link>
                        </div>
                    ) : (
                        <div className="cart-layout">
                            {/* Cart Items */}
                            <div className="cart-items">
                                <AnimatedHeading className="section-title">Cart Items</AnimatedHeading>
                                {cartItems.map((item) => (
                                    <div key={item.id} className="cart-item">
                                        <div className="item-image-wrapper">
                                            <img src={item.image} alt={item.name} className="item-image" />
                                        </div>

                                        <div className="item-details">
                                            <AnimatedHeading as="h3" className="item-name">{item.name}</AnimatedHeading>
                                            <div className="item-options">
                                                <span>Size: {item.size || '10.5'}</span>
                                                <span>Color: {item.color || 'Default'}</span>
                                            </div>
                                            <p className="item-price">${item.price}</p>
                                        </div>

                                        <div className="item-quantity">
                                            <button
                                                className="quantity-btn"
                                                onClick={() => updateQuantity(item.id, -1)}
                                                aria-label="Decrease quantity"
                                            >
                                                <FiMinus />
                                            </button>
                                            <span className="quantity-value">{item.quantity}</span>
                                            <button
                                                className="quantity-btn"
                                                onClick={() => updateQuantity(item.id, 1)}
                                                aria-label="Increase quantity"
                                            >
                                                <FiPlus />
                                            </button>
                                        </div>

                                        <div className="item-total">
                                            <p className="item-total-price">${item.price * item.quantity}</p>
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeFromCart(item.id)}
                                                aria-label="Remove item"
                                            >
                                                <FiX /> Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Cart Summary */}
                            <div className="cart-summary">
                                <AnimatedHeading className="summary-title">Order Summary</AnimatedHeading>

                                <div className="summary-details">
                                    <div className="summary-row">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Shipping</span>
                                        <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Tax</span>
                                        <span>${tax.toFixed(2)}</span>
                                    </div>
                                    <div className="summary-divider"></div>
                                    <div className="summary-row summary-total">
                                        <span>Total</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                </div>

                                {shipping > 0 && (
                                    <div className="shipping-notice">
                                        <p>Add ${(200 - subtotal).toFixed(2)} more for free shipping!</p>
                                    </div>
                                )}

                                <button
                                    className={`btn btn-primary checkout-btn ${isCheckingOut ? 'loading' : ''}`}
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut}
                                >
                                    {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'} <FiArrowRight />
                                </button>

                                <Link to="/shop" className="continue-shopping">
                                    <FiArrowLeft />
                                    <span>RETURN TO COLLECTION</span>
                                    <div className="link-line"></div>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Cart;
