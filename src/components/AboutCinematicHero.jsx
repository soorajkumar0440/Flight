import React, { useState, useEffect, useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './AboutCinematicHero.css';

const AboutCinematicHero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 }); // Percentage based for better scaling
    const [isHovering, setIsHovering] = useState(false);
    const heroRef = useRef(null);
    const lensSize = 150;

    // Smooth cursor tracking
    const [smoothPos, setSmoothPos] = useState({ x: 50, y: 50 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!heroRef.current) return;
            const rect = heroRef.current.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setMousePosition({ x, y });
        };

        const hero = heroRef.current;
        if (hero) {
            hero.addEventListener('mousemove', handleMouseMove);
        }

        return () => {
            if (hero) {
                hero.removeEventListener('mousemove', handleMouseMove);
            }
        };
    }, []);

    // LERP for smooth movement
    useEffect(() => {
        let animationFrameId;
        const lerp = () => {
            setSmoothPos(prev => ({
                x: prev.x + (mousePosition.x - prev.x) * 0.1,
                y: prev.y + (mousePosition.y - prev.y) * 0.1
            }));
            animationFrameId = requestAnimationFrame(lerp);
        };
        lerp();
        return () => cancelAnimationFrame(animationFrameId);
    }, [mousePosition]);

    const heroImage = "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=2000";

    return (
        <section
            className="about-cinematic-hero"
            ref={heroRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            {/* Layer 1: Dimmed Base Background */}
            <div className="hero-base-layer">
                <img src={heroImage} alt="Heritage" className="hero-img-base" />
                <div className="hero-overlay-dark"></div>
                <div className="about-hero-content container">
                    <span className="cinematic-badge">THE STORY OF FLIGHT</span>
                    <h1 className="cinematic-title base">
                        BEYOND THE <br />
                        <span className="outline-text">HORIZON</span>
                    </h1>
                </div>
            </div>

            {/* Layer 2: Revealed Sharp Layer */}
            <div
                className="hero-reveal-layer"
                style={{
                    clipPath: `circle(${lensSize}px at ${smoothPos.x}% ${smoothPos.y}%)`,
                    WebkitClipPath: `circle(${lensSize}px at ${smoothPos.x}% ${smoothPos.y}%)`,
                }}
            >
                <img src={heroImage} alt="Heritage Sharp" className="hero-img-reveal" />
                <div className="about-hero-content container">
                    <span className="cinematic-badge revealed">ESTABLISHED 1985</span>
                    <h1 className="cinematic-title revealed">
                        BEYOND THE <br />
                        <span className="vibrant-text">HORIZON</span>
                    </h1>
                </div>
                {/* Spotlight optic ring */}
                <div
                    className="spotlight-optic"
                    style={{
                        left: `${smoothPos.x}%`,
                        top: `${smoothPos.y}%`,
                    }}
                ></div>
            </div>

            {/* Floating Info Snippet (Follows cursor slightly) */}
            <div
                className={`cinematic-info-box ${isHovering ? 'active' : ''}`}
                style={{
                    left: `${smoothPos.x}%`,
                    top: `${smoothPos.y + 5}%`,
                    transform: `translate(-50%, 20px)`
                }}
            >
                <p>INNOVATION. SPEED. POWER.</p>
                <div className="info-line"></div>
            </div>

            <div className="about-hero-scroll-indicator cinematic">
                <span className="scroll-line"></span>
                <span className="scroll-text">OUR LEGACY</span>
            </div>
        </section>
    );
};

export default AboutCinematicHero;
