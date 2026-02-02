import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiTruck, FiShield, FiRefreshCw, FiCheck } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import AnimatedHeading from '../components/AnimatedHeading';
import './ProductDetail.css';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { addToCart } = useCart();

    // Find the product based on ID
    const product = products.find(p => p.id === parseInt(id)) || products[0];

    const [selectedImage, setSelectedImage] = useState(null);

    // Reset selected image when product changes
    useEffect(() => {
        if (product) {
            setSelectedImage(product.images && product.images.length > 0 ? product.images[0] : product.image);
        }
    }, [product]);

    if (!product) {
        return <div className="text-white text-center p-20">Product not found</div>;
    }

    const handleAddToCart = () => {
        if (isAdding || isSuccess) return;
        setIsAdding(true);

        // Add to global cart context
        addToCart(product, quantity, selectedSize);

        setTimeout(() => {
            setIsAdding(false);
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
            }, 2500);
        }, 1500);
    };

    const relatedProducts = [
        {
            id: 2,
            name: "AIR JORDAN 4 RETRO",
            category: 'RETRO',
            price: 210,
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000",
            rating: 5,
            reviews: 320,
        },
        {
            id: 3,
            name: "JORDAN ZION 3",
            category: 'PERFORMANCE',
            price: 140,
            image: "https://images.unsplash.com/photo-1605405748313-a416a1b84491?auto=format&fit=crop&q=80&w=1000",
            rating: 4,
            reviews: 125,
        },
    ];

    return (
        <div className="product-detail">
            {/* Breadcrumb */}
            <div className="breadcrumb container">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/shop">Shop</Link>
                <span>/</span>
                <span>{product.name}</span>
            </div>

            {/* Product Info */}
            <section className="product-section container">
                <div className="product-layout">
                    {/* Image Gallery */}
                    <div className="product-gallery">
                        <div className="main-image">
                            <img src={selectedImage} alt={product.name} key={selectedImage} />
                            {product.discount && (
                                <span className="discount-badge">-{product.discount}%</span>
                            )}
                        </div>
                        <div className="thumbnail-strip">
                            {(product.images || [product.image]).map((img, index) => (
                                <div
                                    key={index}
                                    className={`thumbnail-item ${selectedImage === img ? 'active' : ''}`}
                                    onClick={() => setSelectedImage(img)}
                                >
                                    <img src={img} alt={`View ${index + 1}`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="product-info-section">
                        <AnimatedHeading as="h1" className="product-title" delay={0.2}>{product.name}</AnimatedHeading>

                        <div className="product-rating">
                            <div className="stars">
                                {[...Array(5)].map((_, index) => (
                                    <span key={index} className={`star ${index < product.rating ? 'filled' : ''}`}>
                                        ★
                                    </span>
                                ))}
                            </div>
                            <span className="reviews-count">({product.reviews} reviews)</span>
                        </div>

                        <div className="product-pricing">
                            {product.originalPrice && (
                                <span className="original-price">${product.originalPrice}</span>
                            )}
                            <span className="current-price">${product.price}</span>
                        </div>

                        <p className="product-description">{product.description}</p>

                        {/* Size Selection */}
                        <div className="size-selection">
                            <AnimatedHeading as="h3">Select Size</AnimatedHeading>
                            <div className="size-options">
                                {(product.sizes || ['7', '8', '9', '10', '11']).map((size) => (
                                    <button
                                        key={size}
                                        className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="quantity-selection">
                            <AnimatedHeading as="h3">Quantity</AnimatedHeading>
                            <div className="quantity-controls">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)}>+</button>
                            </div>
                        </div>

                        <div className="product-actions">
                            <button
                                className={`btn btn-primary add-to-cart ${isAdding ? 'adding' : ''} ${isSuccess ? 'success' : ''}`}
                                onClick={handleAddToCart}
                            >
                                <div className="btn-content">
                                    <span className="btn-icon">
                                        {isSuccess ? <FiCheck /> : <FiShoppingCart />}
                                    </span>
                                    <span className="btn-text">
                                        {isAdding ? 'Adding...' : isSuccess ? 'Added to Cart' : 'Add to Cart'}
                                    </span>
                                </div>
                                {isAdding && <div className="spinner"></div>}
                                <div className="btn-particles"></div>
                            </button>
                            <button className="btn btn-outline wishlist-btn">
                                <FiHeart /> Wishlist
                            </button>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="product-features">
                        <div className="feature-item">
                            <FiTruck />
                            <div>
                                <AnimatedHeading as="h4">Free Shipping</AnimatedHeading>
                                <p>On orders over $200</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <FiShield />
                            <div>
                                <AnimatedHeading as="h4">Secure Payment</AnimatedHeading>
                                <p>100% secure transactions</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <FiRefreshCw />
                            <div>
                                <AnimatedHeading as="h4">Easy Returns</AnimatedHeading>
                                <p>30-day return policy</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Details */}
            <section className="details-section container">
                <div className="details-content">
                    <AnimatedHeading>Product Details</AnimatedHeading>
                    <ul className="features-list">
                        {(product.features || ['Premium materials', 'Innovation technology', 'Signature style']).map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Related Products */}
            <section className="related-products section container">
                <AnimatedHeading className="section-title">You May Also Like</AnimatedHeading>
                <div className="related-grid">
                    {relatedProducts.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default ProductDetail;
