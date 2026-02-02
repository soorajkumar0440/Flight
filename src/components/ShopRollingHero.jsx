import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './ShopRollingHero.css';

const ShopRollingHero = () => {
    const tubeRef = useRef(null);
    const words = ["AEROFLIGHT", "COLLECTION", "ELITE GEAR", "DROP 2026"];

    useEffect(() => {
        const lines = tubeRef.current.querySelectorAll('.rolling-line');
        const width = window.innerWidth;
        const depth = -width / 10; // Dynamic depth based on viewport
        const transformOrigin = `50% 50% ${depth}px`;

        // 3D Setup
        gsap.set(lines, { perspective: 800, transformStyle: "preserve-3d" });

        const tl = gsap.timeline({ repeat: -1 });
        const animTime = 2.5; // Significantly slower
        const staggerTime = 1.2; // Increase delay between words

        lines.forEach((line, index) => {
            const chars = line.querySelectorAll('.char');

            // Animation for each character in the word
            tl.fromTo(
                chars,
                {
                    rotationX: -90,
                    opacity: 0,
                    z: -50
                },
                {
                    rotationX: 90,
                    opacity: 1, // Full cycle of visibility
                    z: 0,
                    stagger: 0.05,
                    duration: animTime,
                    ease: "power2.inOut",
                    transformOrigin,
                    // Keyframes for the "rolling" feel (visible in middle, fade out at edges)
                    modifiers: {
                        opacity: gsap.utils.unitize((val, target) => {
                            // Custom logic to fade at rotation extremes if needed
                            return val;
                        })
                    }
                },
                index * staggerTime
            );
        });

        // Add a subtle drift to the background
        gsap.to('.hero-visual-bg', {
            y: -20,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

    }, []);

    // Manual character splitting helper
    const splitText = (text) => {
        return text.split('').map((char, i) => (
            <span key={i} className="char" style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));
    };

    return (
        <section className="shop-rolling-hero">
            <div className="hero-visual-bg">
                <img
                    src="https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1500"
                    alt="Hero Shoe"
                    className="hero-main-img"
                />
                <div className="hero-overlay-dark"></div>
            </div>

            <div className="rolling-container container" ref={tubeRef}>
                <div className="tube">
                    {words.map((word, index) => (
                        <h1 key={index} className={`rolling-line line-${index + 1}`}>
                            {splitText(word)}
                        </h1>
                    ))}
                </div>

                <div className="hero-static-content">
                    <p className="hero-mini-desc">ENGINEERED FOR THE STREETS. CRAFTED FOR THE LEGEND.</p>
                    <div className="shop-hero-badge">AEROFLIGHT EXCLUSIVE</div>
                </div>
            </div>

            <div className="scroll-hint">
                <div className="mouse"></div>
                <span>EXPLORE DROPS</span>
            </div>
        </section>
    );
};

export default ShopRollingHero;
