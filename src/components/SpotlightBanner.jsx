import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import './SpotlightBanner.css';

// Using the same image for both layers, but we'll filter one in CSS
// Or use your existing images if they represent "Normal" vs "X-Ray/Detail"
import heroImg from '../assets/images/spotlight_main.jpg';

const SpotlightBanner = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const containerRef = useRef(null);
    const textRef = useRef(null);

    // Config for the spotlight size
    const spotlightSize = 250;

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const handleMouseMove = (e) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            setMousePosition({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Entrance Animation
        const tl = gsap.timeline();
        tl.fromTo('.cine-hero-title span',
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out', delay: 0.5 }
        )
            .fromTo('.cine-hero-subtitle',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
                "-=0.8"
            )
            .fromTo('.cine-cta-group',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                "-=0.6"
            );

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section
            className="cine-spotlight-hero"
            ref={containerRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            {/* LAYER 1: Grayscale / Dark Background */}
            <div className="cine-layer base-layer">
                <img src={heroImg} alt="Hero Base" />
                <div className="cine-noise"></div>
                <div className="cine-overlay"></div>
            </div>

            {/* LAYER 2: Vibrant / Color Reveal (Masked) */}
            <div
                className="cine-layer reveal-layer"
                style={{
                    maskImage: `radial-gradient(circle ${spotlightSize}px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`,
                    WebkitMaskImage: `radial-gradient(circle ${spotlightSize}px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`,
                }}
            >
                <img src={heroImg} alt="Hero Vivid" />
                <div className="cine-noise opacity-50"></div>
            </div>

            {/* Decorative Tech Corners */}
            <div className="tech-corner top-left"></div>
            <div className="tech-corner top-right"></div>
            <div className="tech-corner bottom-left"></div>
            <div className="tech-corner bottom-right"></div>

            {/* Spotlight Ring (Follows Mouse) */}
            <div
                className="spotlight-ring"
                style={{
                    left: mousePosition.x,
                    top: mousePosition.y,
                    width: spotlightSize * 2,
                    height: spotlightSize * 2,
                    opacity: isHovering ? 1 : 0
                }}
            >
                <div className="ring-inner">
                    <div className="ring-crosshair top"></div>
                    <div className="ring-crosshair bottom"></div>
                    <div className="ring-crosshair left"></div>
                    <div className="ring-crosshair right"></div>
                </div>
            </div>

            {/* CONTENT OVERLAY */}
            <div className="cine-content-container">
                <div className="cine-text-wrapper" ref={textRef}>
                    <div className="cine-meta-bar">
                        <span className="meta-item">// 001</span>
                        <span className="meta-line"></span>
                        <span className="meta-item">PREMIUM_SERIES</span>
                    </div>
                    <h1 className="cine-hero-title">
                        <span className="outline-text">BEYOND</span>
                        <span className="filled-text">REALITY</span>
                    </h1>
                    <p className="cine-hero-subtitle">
                        THE FUSION OF ELITE CRAFTSMANSHIP AND FUTURISTIC AESTHETIC.
                        <br />
                        <span className="highlight-text">MOVE CURSOR TO REVEAL.</span>
                    </p>

                    <div className="cine-cta-group">
                        <button className="btn-cine-primary">
                            ACQUIRE <FiArrowRight />
                        </button>
                        <button className="btn-cine-outline">
                            <FiPlay /> MISSION BRIEF
                        </button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="cine-scroll-down">
                <span>SCROLL</span>
                <div className="scrolldown-line"></div>
            </div>
        </section>
    );
};

export default SpotlightBanner;
