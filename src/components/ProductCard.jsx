import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import AnimatedHeading from './AnimatedHeading';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);
    const cardRef = useRef(null);

    // 3D Tilt Logic
    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation (max +/- 7 degrees for ultra-premium feel)
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        if (cardRef.current) {
            cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        }
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="premium-card-wrapper" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
            <Link to={`/product/${product.id}`} className="premium-card-inner" ref={cardRef}>

                {/* Visual Accent: Light Sweep & Reflection */}
                <div className="card-reflection"></div>

                {/* Minimalist Tags */}
                <div className="premium-tags">
                    {product.isNew && <span className="p-tag p-tag-new">NEW</span>}
                    {product.discount && <span className="p-tag p-tag-sale">-{product.discount}%</span>}
                </div>

                {/* Imagery Area */}
                <div className="premium-image-container">
                    <div className="image-aura"></div>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="premium-product-img"
                        loading="lazy"
                    />
                </div>

                {/* Content Area */}
                <div className="premium-card-info">
                    <div className="premium-info">
                        <div className="premium-main">
                            <span className="premium-category">{product.category}</span>
                            <AnimatedHeading as="h3" className="premium-title">{product.name}</AnimatedHeading>
                        </div>
                    </div>

                    <div className="info-footer">
                        <div className="premium-price-group">
                            <span className="premium-current-price">${product.price}</span>
                            {product.originalPrice && (
                                <span className="premium-old-price">${product.originalPrice}</span>
                            )}
                        </div>

                        <button
                            className={`premium-add-btn ${added ? 'added' : ''}`}
                            onClick={handleAddToCart}
                            aria-label="Add to cart"
                        >
                            <div className="btn-glow"></div>
                            {added ? <FiCheck size={18} /> : <FiPlus size={20} />}
                        </button>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
