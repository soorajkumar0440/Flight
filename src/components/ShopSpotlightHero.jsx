import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ShopSpotlightHero.css';

// Import images - using the original ones which were likely the "green" ones user mentioned
import mainImg from '../assets/images/spotlight_detail.jpg';
import detailImg from '../assets/images/spotlight_main.jpg';

const ShopSpotlightHero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const sectionRef = useRef(null);
    const mainImgRef = useRef(null);
    const detailImgRef = useRef(null);
    const textRef = useRef(null);
    const lensSize = 150;

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const handleMouseMove = (e) => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            setMousePosition({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            });
        };

        const section = sectionRef.current;
        if (section) {
            section.addEventListener('mousemove', handleMouseMove);
        }

        const ctx = gsap.context(() => {
            // Parallax for main image
            gsap.to(mainImgRef.current, {
                y: -100,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });

            // Parallax for detail image
            gsap.to(detailImgRef.current, {
                y: 50,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5
                }
            });
        }, sectionRef);

        return () => {
            if (section) section.removeEventListener('mousemove', handleMouseMove);
            ctx.revert();
        };
    }, []);

    return (
        <section
            className="spotlight-elite-banner"
            ref={sectionRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            <div className="elite-bg-black-hole"></div>

            <div
                className="elite-content-reveal"
                style={{
                    maskImage: isHovering
                        ? `radial-gradient(circle ${lensSize}px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`
                        : 'none',
                    WebkitMaskImage: isHovering
                        ? `radial-gradient(circle ${lensSize}px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`
                        : 'none',
                }}
            >
                <div className="elite-bg-grid"></div>
                <div className="elite-container">
                    <div className="elite-visual-side">
                        <div className="elite-main-frame">
                            <img
                                src={mainImg}
                                alt="Lifestyle"
                                className="elite-main-img"
                                ref={mainImgRef}
                            />
                            <div className="elite-frame-overlay"></div>
                        </div>
                    </div>

                    <div className="elite-content-side">
                        <div className="elite-text-box" ref={textRef}>
                            <span className="elite-tag">VIBRANT PERFORMANCE</span>
                            <h2 className="elite-title">
                                ELEVATE YOUR <br />
                                <span className="elite-outline">STYLE</span>
                            </h2>
                            <div className="elite-divider crimson"></div>
                            <p className="elite-desc">
                                A bold fusion of speed and spirit. Our latest series brings
                                vibrant energy and high-performance engineering to every stride.
                            </p>
                            <button className="elite-explore-btn red-theme">
                                SHOP THE COLLECTION
                                <span className="btn-line-red"></span>
                            </button>
                        </div>

                        <div className="elite-detail-frame crimson-border">
                            <img
                                src={detailImg}
                                alt="Detail"
                                className="elite-detail-img vibrant"
                                ref={detailImgRef}
                            />
                            <div className="elite-detail-badge red-bg">CRIMSON SERIES</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Microscope lens effect - Silver Style */}
            <div
                className={`microscope-lens-silver ${isHovering ? 'active' : ''}`}
                style={{
                    left: mousePosition.x - lensSize,
                    top: mousePosition.y - lensSize,
                    width: lensSize * 2,
                    height: lensSize * 2,
                }}
            >
                <div className="lens-inner-ring-silver"></div>
                <div className="lens-crosshair-silver horizontal"></div>
                <div className="lens-crosshair-silver vertical"></div>
                <div className="lens-glow-silver"></div>
            </div>

            <div className="elite-scroll-indicator">
                <span className="scroll-line"></span>
                <span className="scroll-text">REVEAL THE EXTRAORDINARY</span>
            </div>
        </section>
    );
};

export default ShopSpotlightHero;
