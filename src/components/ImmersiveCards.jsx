import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiWifi, FiShield, FiStar, FiZap } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedHeading from './AnimatedHeading';
import './ImmersiveCards.css';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ImmersiveCards = () => {
    const sectionRef = useRef(null);
    const cardsContainerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Entrance Animation - Explicit fromTo for visibility guarantee
            gsap.fromTo(cardsRef.current,
                {
                    y: 100,
                    autoAlpha: 0,
                    rotateZ: 10,
                    scale: 0.8
                },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top center+=150",
                        toggleActions: "play none none reverse",
                    },
                    y: 0,
                    autoAlpha: 1, // Handles both opacity and visibility
                    rotateZ: 0,
                    scale: 1,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: "power4.out",
                }
            );

            // 2. Floating Idle Animation
            cardsRef.current.forEach((card, i) => {
                if (card) {
                    gsap.to(card, {
                        y: -20,
                        duration: 2.5 + i * 0.5,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        delay: i * 0.2
                    });
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e) => {
        if (!cardsContainerRef.current) return;

        const { left, top, width, height } = cardsContainerRef.current.getBoundingClientRect();
        const mouseX = e.clientX - left;
        const mouseY = e.clientY - top;

        const centerX = width / 2;
        const centerY = height / 2;

        const moveX = (mouseX - centerX) / 10;
        const moveY = (mouseY - centerY) / 10;

        cardsRef.current.forEach((card) => {
            if (card) {
                gsap.to(card, {
                    rotateY: moveX,
                    rotateX: -moveY,
                    duration: 0.8,
                    ease: "power2.out",
                });
            }
        });
    };

    const cards = [
        { brand: "FLIGHT CLUB", number: "8542", holder: "JUMPMAN PRO" },
        { brand: "FLIGHT CLUB", number: "2389", holder: "AIR JORDAN" },
        { brand: "FLIGHT CLUB", number: "7621", holder: "RETRO MAX" },
    ];

    return (
        <section className="immersive-hero" ref={sectionRef} onMouseMove={handleMouseMove}>
            <div className="immersive-text">
                <div className="immersive-content container">
                    <AnimatedHeading as="h1">UNLOCK <span className="highlight">VIP</span> ACCESS</AnimatedHeading>
                    <p>JOIN THE INNER CIRCLE OF FLIGHT CULTURE. EXCLUSIVE DROPS, EARLY ACCESS, AND ELITE STATUS.</p>
                    <Link to="/shop" className="cta-btn">
                        JOIN NOW <FiArrowRight />
                    </Link>
                </div>
            </div>

            <div className="cards" ref={cardsContainerRef}>
                {cards.map((card, i) => (
                    <div
                        className={`card card-${i + 1}`}
                        key={i}
                        ref={(el) => (cardsRef.current[i] = el)}
                    >
                        <div className="card-glow"></div>
                        <div className="card-content">
                            <div className="card-top">
                                <span className="card-brand">{card.brand}</span>
                                <FiWifi className="contactless-icon" />
                            </div>
                            <div className="card-chip">
                                <div className="chip-lines">
                                    <span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div className="card-number">
                                <span>••••</span>
                                <span>••••</span>
                                <span>••••</span>
                                <span>{card.number}</span>
                            </div>
                            <div className="card-bottom">
                                <div className="card-holder">
                                    <small>CARD HOLDER</small>
                                    <strong>{card.holder}</strong>
                                </div>
                                <div className="card-expiry">
                                    <small>EXPIRES</small>
                                    <strong>12/28</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ImmersiveCards;
