import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { FiArrowRight } from 'react-icons/fi';
import './HomeRollingHero.css';
import heroShoe from '../assets/images/ultra_premium_hero.png';

const HomeRollingHero = () => {
    const tubeRef = useRef(null);
    const shoeRef = useRef(null);
    const sectionRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const words = ["LIMITLESS", "PREMIUM", "EVOLUTION", "LEGACY"];
    const spotlightSize = 300;

    useEffect(() => {
        const ctx = gsap.context(() => {
            const lines = tubeRef.current.querySelectorAll('.hr-rolling-line');
            const width = window.innerWidth;
            const depth = -width / 8; // Deeper depth for more dramatic 3D
            const transformOrigin = `50% 50% ${depth}px`;

            // 3D Rolling Text GSAP
            const tl = gsap.timeline({ repeat: -1 });
            const animTime = 3;
            const staggerTime = 1.4;

            lines.forEach((line, index) => {
                const chars = line.querySelectorAll('.char');

                tl.fromTo(chars,
                    { rotationX: -90, opacity: 0, z: -100 },
                    {
                        rotationX: 90,
                        opacity: 1,
                        z: 0,
                        stagger: 0.05,
                        duration: animTime,
                        ease: "power3.inOut",
                        transformOrigin
                    },
                    index * staggerTime
                );
            });

            // Gentle Shoe Float
            gsap.to(shoeRef.current, {
                y: -15,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Complex Parallax Tracking
            const handleMouseMove = (e) => {
                if (!sectionRef.current) return;
                const rect = sectionRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                setMousePosition({ x, y });

                const moveX = (e.clientX - window.innerWidth / 2) / window.innerWidth;
                const moveY = (e.clientY - window.innerHeight / 2) / window.innerHeight;

                gsap.to(shoeRef.current, {
                    x: moveX * 40,
                    y: moveY * 40 + (Math.sin(Date.now() * 0.001) * 5),
                    rotateY: moveX * 15,
                    rotateX: -moveY * 15,
                    duration: 1.5,
                    ease: "power2.out"
                });
            };

            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const splitText = (text) => {
        return text.split('').map((char, i) => (
            <span key={i} className="char" style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));
    };

    return (
        <section
            className="home-rolling-hero"
            ref={sectionRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            <div className="hr-noise"></div>

            {/* Centered Background Hero Image */}
            <div className="hr-bg-visual-centered">
                {/* Base Layer: Dark/Grayscale */}
                <img
                    src={heroShoe}
                    alt="Elite Base"
                    className="hr-main-img-base"
                />

                {/* Reveal Layer: Clean Spotlight */}
                <div
                    className="hr-reveal-layer"
                    style={{
                        maskImage: `radial-gradient(circle ${spotlightSize}px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 80%)`,
                        WebkitMaskImage: `radial-gradient(circle ${spotlightSize}px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 80%)`,
                    }}
                >
                    <img src={heroShoe} alt="Elite Alpha" className="hr-main-img-reveal" ref={shoeRef} />
                </div>
            </div>

            {/* Overlapping 3D Rolling Text */}
            <div className="hr-rolling-container container" ref={tubeRef}>
                <div className="hr-tube-wrapper">
                    {words.map((word, index) => (
                        <h1 key={index} className={`hr-rolling-line line-${index + 1}`}>
                            {splitText(word)}
                        </h1>
                    ))}
                </div>

                <div className="hr-static-footer">
                    <div className="hr-line-accent"></div>
                    <p className="hr-motto">BEYOND PERFORMANCE. BEYOND IMAGINATION.</p>
                    <div className="hr-cta-wrap">
                        <Link to="/shop" className="hr-btn-minimalist">
                            ENTER COLLECTION <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Side Indicators */}
            <div className="hr-side-meta left">SERIES_2026 // LAB</div>
            <div className="hr-side-meta right">ELITE_DROP v1.2</div>

            {/* Scroll Hint */}
            <div className="hr-scroll-indicator">
                <div className="hr-scroll-line"></div>
                <span>DRAG TO DISCOVER</span>
            </div>
        </section>
    );
};

export default HomeRollingHero;
