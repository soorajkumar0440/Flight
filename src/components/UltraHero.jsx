import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { FiArrowRight, FiPlay, FiTarget, FiZap, FiActivity } from 'react-icons/fi';
import './UltraHero.css';
import heroShoe from '../assets/images/ultra_premium_hero.png';

const UltraHero = () => {
    const sectionRef = useRef(null);
    const shoeRef = useRef(null);
    const textRef = useRef(null);
    const bgRef = useRef(null);
    const [specValues, setSpecValues] = useState({ weight: 0, energy: 0 });

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Entrance Animations
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.fromTo('.uh-bg-text',
                { opacity: 0, scale: 0.8, filter: 'blur(20px)' },
                { opacity: 0.05, scale: 1, filter: 'blur(0px)', duration: 2.5 }
            )
                .fromTo('.uh-title-line',
                    { y: 100, opacity: 0, skewY: 10 },
                    { y: 0, opacity: 1, skewY: 0, duration: 1.5, stagger: 0.2 },
                    "-=2"
                )
                .fromTo('.uh-shoe-wrapper',
                    { x: 300, opacity: 0, rotate: 25, scale: 0.4 },
                    { x: 0, opacity: 1, rotate: 0, scale: 1, duration: 2 },
                    "-=1.5"
                )
                .fromTo('.uh-subtitle, .uh-cta-group, .uh-tech-tag',
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
                    "-=1"
                );

            // Tech Data Points Animation
            gsap.fromTo('.uh-data-point',
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1, stagger: 0.2, delay: 1.5 }
            );

            // Spec Counting Animation
            const specCounter = { w: 0, e: 0 };
            gsap.to(specCounter, {
                w: 12.5,
                e: 25,
                duration: 2,
                delay: 1.8,
                ease: "power2.out",
                onUpdate: () => {
                    setSpecValues({
                        weight: specCounter.w.toFixed(1),
                        energy: Math.floor(specCounter.e)
                    });
                }
            });

            // Laser Scanner Sweep
            gsap.fromTo('.uh-scanner-bar',
                { top: '-10%' },
                { top: '110%', duration: 4, repeat: -1, ease: "none" }
            );

            // Floating Animation for Shoe
            gsap.to(shoeRef.current, {
                y: -30,
                rotate: 3,
                duration: 3.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Parallax Effect on Mouse Move
            const handleMouseMove = (e) => {
                const { clientX, clientY } = e;
                const { innerWidth, innerHeight } = window;

                const moveX = (clientX - innerWidth / 2) / innerWidth;
                const moveY = (clientY - innerHeight / 2) / innerHeight;

                gsap.to(shoeRef.current, {
                    x: moveX * 60,
                    y: moveY * 60,
                    rotateY: moveX * 25,
                    rotateX: -moveY * 25,
                    duration: 1.2,
                    ease: "power2.out"
                });

                gsap.to('.uh-bg-text', {
                    x: -moveX * 100,
                    y: -moveY * 100,
                    duration: 2,
                    ease: "power2.out"
                });

                gsap.to('.uh-data-point', {
                    x: moveX * 30,
                    y: moveY * 30,
                    stagger: 0.05,
                    duration: 1
                });
            };

            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="uh-hero" ref={sectionRef}>
            {/* Cinematic Background Elements */}
            <div className="uh-noise"></div>
            <div className="uh-background" ref={bgRef}>
                <div className="uh-gradient-mesh"></div>
                <h2 className="uh-bg-text">JUMP MAN</h2>
            </div>

            {/* Tech UI HUD Components */}
            <div className="uh-huduh-corner-tl"><div className="uh-hud-line"></div></div>
            <div className="uh-huduh-corner-tr"><div className="uh-hud-line"></div></div>
            <div className="uh-huduh-corner-bl"><div className="uh-hud-line"></div></div>

            <div className="container uh-container">
                <div className="uh-content" ref={textRef}>
                    <div className="uh-heading-stack">
                        <div className="uh-meta-top">
                            <span className="uh-exclusive-label">EXCLUSIVE RELEASE</span>
                            <div className="uh-industrial-badge">SYSTEM ACCESS</div>
                        </div>

                        <h1 className="uh-title">
                            <span className="uh-title-primary">MEMBER</span>
                            <span className="uh-title-secondary outlined">VAULT</span>
                        </h1>

                        <div className="uh-meta-bottom">
                            <span className="uh-edition-tag">PROTOCOL // v2.0.4</span>
                            <div className="uh-status-pulse">
                                <span className="pulse-dot"></span>
                                <span className="pulse-text">ACTIVE_SESSION</span>
                            </div>
                        </div>
                    </div>

                    <p className="uh-subtitle">
                        The convergence of elite biomechanics and neo-futuristic
                        engineering. Designed for those who demand ultimate
                        response in every dimension.
                    </p>

                    <div className="uh-cta-group">
                        <Link to="/shop" className="uh-btn uh-btn-primary">
                            ACQUIRE NOW <FiArrowRight />
                        </Link>
                        <button className="uh-btn uh-btn-outline">
                            <FiPlay /> MISSION BRIEF
                        </button>
                    </div>

                    <div className="uh-specs">
                        <div className="uh-spec-item">
                            <FiZap className="uh-spec-icon" />
                            <div className="uh-spec-data">
                                <span className="uh-spec-value">{specValues.weight}%</span>
                                <span className="uh-spec-label">LIGHTER MASS</span>
                            </div>
                        </div>
                        <div className="uh-spec-item">
                            <FiTarget className="uh-spec-icon" />
                            <div className="uh-spec-data">
                                <span className="uh-spec-value">{specValues.energy}%</span>
                                <span className="uh-spec-label">KINETIC RETURN</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="uh-shoe-wrapper">
                    <div className="uh-shoe-container">
                        <div className="uh-scanner-bar"></div>
                        <div className="uh-shoe-glow"></div>

                        {/* Floating Data Points */}
                        <div className="uh-data-point pt-1" style={{ top: '20%', left: '10%' }}>
                            <div className="uh-dp-circle"></div>
                            <div className="uh-dp-line"></div>
                            <span className="uh-dp-label">CARBON_FIBER_PLATE</span>
                        </div>
                        <div className="uh-data-point pt-2" style={{ bottom: '25%', right: '5%' }}>
                            <div className="uh-dp-circle"></div>
                            <div className="uh-dp-line"></div>
                            <span className="uh-dp-label">ZOOM_AIR_STROBEL</span>
                        </div>
                        <div className="uh-data-point pt-3" style={{ top: '40%', right: '15%' }}>
                            <div className="uh-dp-circle"></div>
                            <div className="uh-dp-line"></div>
                            <span className="uh-dp-label">FLIGHT_PLY_MESH</span>
                        </div>

                        <img
                            src={heroShoe}
                            alt="Modern Ultra Premium Shoe"
                            className="uh-shoe-img"
                            ref={shoeRef}
                        />
                        <div className="uh-shoe-reflection"></div>
                    </div>
                </div>
            </div>

            <div className="uh-side-meta">
                <div className="uh-coordinate">LAT 45.523062 / LONG -122.676482</div>
                <div className="uh-serial">S/N: 23-FLT-2024</div>
            </div>

            <div className="uh-scroll-indicator">
                <div className="uh-mouse">
                    <div className="uh-wheel"></div>
                </div>
                <span>INITIATE SCROLL</span>
            </div>
        </section>
    );
};

export default UltraHero;
