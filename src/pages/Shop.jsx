import React, { useState, useEffect, useRef } from 'react';
import { FiFilter, FiArrowRight, FiZap, FiStar, FiLock, FiPlus } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import ShopSpotlightHero from '../components/ShopSpotlightHero';
import ShopBackground3D from '../components/ShopBackground3D';
import AnimatedHeading from '../components/AnimatedHeading';
import { products } from '../data/products';
import './Shop.css';

gsap.registerPlugin(ScrollTrigger);

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [priceRange, setPriceRange] = useState('all');
    const [sortBy, setSortBy] = useState('featured');
    const marqueeRef = useRef(null);

    const categories = [
        { value: 'all', label: 'All Gear' },
        { value: 'RETRO', label: 'Retro' },
        { value: 'PERFORMANCE', label: 'Performance' },
        { value: 'LIFESTYLE', label: 'Lifestyle' },
        { value: 'KIDS', label: 'Kids' },
    ];

    const sortOptions = [
        { value: 'featured', label: 'Featured' },
        { value: 'price-low', label: 'Low - High' },
        { value: 'price-high', label: 'High - Low' },
        { value: 'newest', label: 'Newest' },
    ];

    const filteredProducts = products.filter((product) => {
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
            return false;
        }
        return true;
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Horizontal Marquee Scroll
            gsap.to(marqueeRef.current, {
                xPercent: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: marqueeRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });

            // 2. Skew on Scroll for Grid Items
            let proxy = { skew: 0 },
                skewSetter = gsap.quickSetter(".product-card-reveal", "skewY", "deg"),
                clamp = gsap.utils.clamp(-20, 20);

            ScrollTrigger.create({
                onUpdate: (self) => {
                    let skew = clamp(self.getVelocity() / -300);
                    if (Math.abs(skew) > Math.abs(proxy.skew)) {
                        proxy.skew = skew;
                        gsap.to(proxy, {
                            skew: 0,
                            duration: 0.8,
                            ease: "power3",
                            overwrite: true,
                            onUpdate: () => skewSetter(proxy.skew)
                        });
                    }
                }
            });

            // 3. Staggered Product Cards Reveal
            gsap.fromTo('.product-card-reveal',
                { opacity: 0, y: 100, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    stagger: {
                        amount: 0.6,
                        grid: "auto",
                        from: "start"
                    },
                    duration: 1.2,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: '.modern-product-grid',
                        start: "top bottom-=100px",
                    }
                }
            );

            // 4. Parallax Sections
            gsap.utils.toArray('.aww-parallax').forEach(section => {
                gsap.to(section, {
                    y: -100,
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        scrub: true,
                        start: "top bottom",
                        end: "bottom top"
                    }
                });
            });
        });

        return () => ctx.revert();
    }, [filteredProducts, selectedCategory]);

    return (
        <div className="aww-shop-container">
            <ShopBackground3D />

            <ShopSpotlightHero />

            {/* AWWWARDS MARQUEE */}
            <div className="aww-marquee-wrapper">
                <div className="aww-marquee" ref={marqueeRef}>
                    <span className="marquee-text">FLIGHT LABORATORY • AERODYNAMIC DESIGN • FUTURE PROTOCOL • FLIGHT LABORATORY • </span>
                    <span className="marquee-text">FLIGHT LABORATORY • AERODYNAMIC DESIGN • FUTURE PROTOCOL • FLIGHT LABORATORY • </span>
                </div>
            </div>

            {/* FLOATING GLASS NAVIGATION */}
            <nav className="aww-nav-container">
                <div className="aww-nav-inner">
                    <div className="aww-pills">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                className={`aww-pill ${selectedCategory === cat.value ? 'active' : ''} cursor-magnetic`}
                                onClick={() => setSelectedCategory(cat.value)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                    <div className="aww-toolbar-controls">
                        <div className="aww-sort-wrapper">
                            <FiFilter />
                            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </nav>

            {/* MAIN GRID SECTION */}
            <section className="aww-grid-section">
                <div className="container">
                    <div className="aww-grid-header reveal-up">
                        <AnimatedHeading className="editorial-title">
                            <span className="outline-text">THE</span> COLLECTION
                        </AnimatedHeading>
                        <div className="editorial-meta">
                            <span className="count">[{filteredProducts.length}]</span>
                            <span className="label">ARTIFACTS AVAILABLE</span>
                        </div>
                    </div>

                    <div className="modern-product-grid">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="product-card-reveal">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* IMMERSIVE MEMBER SECTION */}
            <section className="aww-portal-section aww-parallax">
                <div className="portal-vignette"></div>
                <div className="container">
                    <div className="portal-flex">
                        <div className="portal-visual reveal-up">
                            <div className="visual-orb"></div>
                            <img src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" alt="Exclusive" />
                        </div>
                        <div className="portal-content reveal-up">
                            <div className="portal-heading-stack">
                                <div className="uh-meta-top">
                                    <span className="uh-exclusive-label">EXCLUSIVE RELEASE</span>
                                    <div className="uh-industrial-badge">SYSTEM ACCESS</div>
                                </div>
                                <AnimatedHeading className="portal-title">
                                    <span className="uh-title-primary">MEMBER</span>
                                    <span className="uh-title-secondary outlined">VAULT</span>
                                </AnimatedHeading>
                            </div>
                            <p className="editorial-desc">
                                Experimental drops, heritage colorways, and athlete exclusives.
                                Secure your place in the inner circle.
                            </p>
                            <button className="aww-btn-large cursor-magnetic">
                                INITIALIZE JOIN <FiPlus />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* FUTURE DROPS - LAB PROTOCOL */}
            <section className="aww-lab-section">
                <div className="container">
                    <div className="lab-header reveal-up">
                        <AnimatedHeading className="editorial-title text-center">
                            FUTURE <span className="outline-text">PROTOCOL</span>
                        </AnimatedHeading>
                    </div>
                    <div className="lab-cards">
                        <div className="lab-item reveal-up">
                            <div className="lab-tag">RELEASE 02.14</div>
                            <AnimatedHeading as="h3" className="lab-title">ZION 'FIRE'</AnimatedHeading>
                            <div className="lab-status">OBSERVATION MODE</div>
                        </div>
                        <div className="lab-item reveal-up">
                            <div className="lab-tag">RELEASE 03.22</div>
                            <AnimatedHeading as="h3" className="lab-title">RETRO 'CAT'</AnimatedHeading>
                            <div className="lab-status">PREPARING DEPLOYMENT</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Shop;
