import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { FiArrowRight, FiArrowDown } from 'react-icons/fi';
import './CinematicEditorialHero.css';
import heroShoe from '../assets/images/ultra_premium_hero.png';

const CinematicEditorialHero = () => {
    const containerRef = useRef(null);
    const shoeRef = useRef(null);
    const bgTextRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            // Initial state
            gsap.set('.ce-char', { y: 150, rotateX: -90, opacity: 0 });
            gsap.set('.ce-bg-word', { scale: 0.8, opacity: 0, filter: 'blur(20px)' });
            gsap.set(shoeRef.current, { scale: 0.5, opacity: 0, rotate: 20, x: 200 });

            // Entrance sequence
            tl.to('.ce-bg-word', { scale: 1, opacity: 0.03, filter: 'blur(0px)', duration: 2, stagger: 0.2 })
                .to('.ce-char', { y: 0, rotateX: 0, opacity: 1, duration: 1.5, stagger: 0.03 }, "-=1.5")
                .to(shoeRef.current, { scale: 1, opacity: 1, rotate: 0, x: 0, duration: 2, ease: "expo.out" }, "-=1.2")
                .from('.ce-meta-tag', { x: -30, opacity: 0, stagger: 0.1, duration: 1 }, "-=1")
                .from('.ce-cta-box', { y: 40, opacity: 0, duration: 1 }, "-=0.8");

            // Continuous animations
            gsap.to(shoeRef.current, {
                y: -30,
                rotate: 2,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Parallax on Mouse
            const handleMouseMove = (e) => {
                const { clientX, clientY } = e;
                const { innerWidth, innerHeight } = window;
                const moveX = (clientX - innerWidth / 2) / innerWidth;
                const moveY = (clientY - innerHeight / 2) / innerHeight;

                gsap.to(shoeRef.current, {
                    x: moveX * 60,
                    y: moveY * 60,
                    rotateY: moveX * 20,
                    rotateX: -moveY * 20,
                    duration: 1.5
                });

                gsap.to('.ce-bg-text-layer', {
                    x: -moveX * 100,
                    y: -moveY * 100,
                    duration: 2.5
                });

                gsap.to('.ce-foreground-layer', {
                    x: moveX * 30,
                    y: moveY * 30,
                    duration: 1.8
                });
            };

            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const splitText = (text) => {
        return text.split('').map((char, i) => (
            <span key={i} className="ce-char" style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));
    };

    return (
        <section className="ce-hero" ref={containerRef}>
            <div className="ce-noise"></div>

            {/* Layer 1: Massive Background Outlined Text */}
            <div className="ce-bg-text-layer" ref={bgTextRef}>
                <h2 className="ce-bg-word outline">FLIGHT</h2>
                <h2 className="ce-bg-word outline offset">LEGEND</h2>
            </div>

            <div className="ce-container">
                {/* Layer 2: Main Layout */}
                <div className="ce-main-grid">
                    <div className="ce-left-col">
                        <div className="ce-meta">
                            <span className="ce-meta-tag">// SERIES_2026</span>
                            <span className="ce-meta-tag">ELITE_LABS</span>
                        </div>

                        <div className="ce-title-wrap" ref={titleRef}>
                            <h1 className="ce-title">
                                <span className="ce-line">{splitText("BEYOND")}</span>
                                <br />
                                <span className="ce-line text-red">{splitText("GRAVITY")}</span>
                            </h1>
                        </div>

                        <div className="ce-cta-box">
                            <p className="ce-description">
                                Redefining the boundaries of performance and style.
                                A new era of athletic innovation starts here.
                            </p>
                            <Link to="/shop" className="ce-main-btn">
                                ACQUIRE NOW <FiArrowRight />
                            </Link>
                        </div>
                    </div>

                    <div className="ce-right-col">
                        <div className="ce-shoe-wrapper">
                            <div className="ce-shoe-glow"></div>
                            <img
                                src={heroShoe}
                                alt="Elite Performance"
                                className="ce-shoe-img"
                                ref={shoeRef}
                            />
                            {/* Visual Markers */}
                            <div className="ce-marker m-top">01 / AIR SOURCE</div>
                            <div className="ce-marker m-bottom">TECH SPEC // CARBON</div>
                        </div>
                    </div>
                </div>

                {/* Layer 3: Foreground Overlays */}
                <div className="ce-foreground-layer">
                    <div className="ce-fg-label top">UNIFIED SYSTEM</div>
                    <div className="ce-fg-label bottom">EST. 2026</div>
                </div>
            </div>

            <div className="ce-scroll-hint">
                <FiArrowDown />
                <span>EXPEDITION</span>
            </div>
        </section>
    );
};

export default CinematicEditorialHero;
