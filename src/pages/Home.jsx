import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { FiArrowLeft, FiArrowRight, FiArrowRightCircle, FiShoppingCart, FiArrowUpRight, FiZap, FiTarget, FiBox } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import ParticleBackground from '../components/ParticleBackground';
import HomeRollingHero from '../components/HomeRollingHero';
import ImmersiveCards from '../components/ImmersiveCards';
import AnimatedHeading from '../components/AnimatedHeading';
import './Home.css';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Home = () => {


    const blobsRef = useRef([]);
    const mainRef = useRef(null);
    const archiveRef = useRef(null);
    const cursorRef = useRef(null);
    const scrollWrapperRef = useRef(null);
    const flightLabRef = useRef(null);


    // Tech Specs data
    const techSpecs = [
        { id: 1, label: "AIR ZOOM", desc: "Energy Return", x: -25, y: -20, delay: 0.1 },
        { id: 2, label: "CARBON", desc: "Flight Plate", x: 25, y: 15, delay: 0.3 },
        { id: 3, label: "KNIT 2.0", desc: "Lockdown Fit", x: -20, y: 25, delay: 0.5 },
    ];



    const nextGenProducts = [
        {
            id: 1,
            name: "JORDAN ZION 3 'MUD'",
            category: 'PERFORMANCE',
            price: 140,
            image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000",
            isNew: true,
            rating: 5,
        },
        {
            id: 2,
            name: "JORDAN LUKA 2 'NEBULA'",
            category: 'PERFORMANCE',
            price: 130,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
            isNew: true,
            rating: 4,
        },
        {
            id: 3,
            name: "AIR JORDAN XXXVIII",
            category: 'PERFORMANCE',
            price: 200,
            image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1000",
            isNew: true,
            rating: 5,
        }
    ];



    const moveCursor = (e) => {
        if (!cursorRef.current || !archiveRef.current) return;

        const rect = archiveRef.current.getBoundingClientRect();
        const isInArchive = (
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom
        );

        if (isInArchive) {
            gsap.to(cursorRef.current, {
                opacity: 1,
                scale: 1,
                x: e.clientX,
                y: e.clientY,
                duration: 0.2
            });
        } else {
            gsap.to(cursorRef.current, { opacity: 0, scale: 0, duration: 0.3 });
        }
    };

    useEffect(() => {





        // Infinite Train Scroll for Archives
        const archivesSection = archiveRef.current;
        const scrollWrapper = scrollWrapperRef.current;

        if (archivesSection && scrollWrapper) {
            const scrollWidth = scrollWrapper.scrollWidth;

            // Continuous Infinite Loop
            gsap.to(scrollWrapper, {
                x: -scrollWidth / 2, // Move half the width (the original set)
                duration: 20, // Adjust speed here
                ease: "none",
                repeat: -1,
                onRepeat: () => {
                    gsap.set(scrollWrapper, { x: 0 });
                }
            });
        }

        // Craftsmanship Zoom
        gsap.fromTo('.zoom-img',
            { scale: 1.2 },
            {
                scale: 1,
                scrollTrigger: {
                    trigger: '.craft-grid',
                    start: "top bottom",
                    scrub: true
                }
            }
        );

        // Lifestyle staggered entrance
        gsap.from('.v-card', {
            scrollTrigger: {
                trigger: '.full-v-grid',
                start: "top center+=100",
            },
            opacity: 0,
            y: 100,
            stagger: 0.2,
            duration: 1.2,
            ease: "power4.out"
        });

        // Philosophy Text Bounce (Continuous)
        const philChars = gsap.utils.toArray('.phil-bounce .char');
        if (philChars.length > 0) {
            gsap.fromTo(philChars,
                { y: 0 },
                {
                    y: -15,
                    duration: 0.6,
                    stagger: {
                        each: 0.05,
                        repeat: -1,
                        yoyo: true
                    },
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: ".philosophy",
                        start: "top center+=100",
                        toggleActions: "play pause resume reverse"
                    }
                }
            );
        }


        // Member Portal Glow Effect
        gsap.to('.glow-orb', {
            scale: 1.5,
            opacity: 0.6,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Flight Lab Pinning & 3D Animation (Desktop Only)
        let mm = gsap.matchMedia();

        mm.add("(min-width: 1025px)", () => {
            if (flightLabRef.current) {
                const labTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: flightLabRef.current,
                        start: "top top",
                        end: "+=3000",
                        pin: true,
                        scrub: 1,
                        onUpdate: (self) => {
                            gsap.set('.lab-grid', {
                                rotateX: 60 - self.progress * 40,
                                y: -self.progress * 200,
                                opacity: 1 - Math.abs(self.progress - 0.5) * 2
                            });
                        }
                    }
                });

                labTl.fromTo('.lab-title-bg',
                    { opacity: 0, scale: 0.5, z: -500 },
                    { opacity: 1, scale: 1, z: 0, duration: 1 }
                )
                    .fromTo('.lab-shoe-blueprint',
                        { opacity: 0, x: 500, rotateY: 90 },
                        { opacity: 1, x: 0, rotateY: -20, duration: 2 },
                        "-=0.5"
                    )
                    .fromTo('.lab-spec-card',
                        { opacity: 0, y: 100, rotateX: 45 },
                        { opacity: 1, y: 0, rotateX: 0, stagger: 0.5, duration: 2 },
                        "-=1"
                    )
                    .to('.lab-shoe-blueprint', {
                        z: 200,
                        scale: 1.2,
                        duration: 2
                    });
            }
        });

        // Mobile Fallback: Simple Reveal (no opacity fade to avoid hidden content on load)
        mm.add("(max-width: 1024px)", () => {
            gsap.set('.lab-spec-card', { opacity: 1, y: 0 }); // Ensure visible immediately
            gsap.from('.lab-shoe-blueprint', {
                scrollTrigger: {
                    trigger: '.flight-lab',
                    start: "top center+=100",
                },
                scale: 0.9,
                duration: 0.6,
                ease: "power2.out"
            });
        });


        window.addEventListener('mousemove', moveCursor);


        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
            window.removeEventListener('mousemove', moveCursor);

        };
    }, []);

    const handleArchiveNav = () => {
        // Nav is now handled by mousemove for a "train" feel
    };



    return (
        <main className="home-main" ref={mainRef}>
            {/* 1. HOME ROLLING HERO SECTION */}
            <HomeRollingHero />

            {/* 1.5 IMMERSIVE VIP CARDS */}
            <ImmersiveCards />

            {/* 2. PHILOSOPHY SECTION - Refined */}
            <section className="section philosophy bg-black reveal-section">
                <div className="container">
                    <div className="philosophy-grid">
                        <div className="phil-left">
                            <AnimatedHeading className="section-heading phil-bounce">
                                {"MORE THAN"}
                                <br />
                                {"A BRAND"}
                            </AnimatedHeading>
                            <div className="accent-line"></div>
                        </div>
                        <div className="phil-right">
                            <p className="big-text cine-text phil-bounce">
                                {"WE DON'T JUST MAKE SHOES. WE MAKE HISTORY. EVERY STITCH IS A TESTAMENT TO THE WILL TO WIN.".split("").map((char, i) => (
                                    <span key={i} className="char" style={{ display: 'inline-block' }}>{char === " " ? "\u00A0" : char}</span>
                                ))}
                            </p>
                            <Link to="/about" className="link-arrow">OUR PHILOSOPHY <FiArrowRight /></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. FLIGHT ARCHIVES - Relocated & Fixed */}
            <section
                className="section archives bg-black"
                ref={archiveRef}
            >
                <div className="container">
                    <div className="section-header-centered">
                        <span className="subtitle">THE COLLECTION</span>
                        <AnimatedHeading className="title" delay={0.1}>FLIGHT <span className="text-red">ARCHIVES</span></AnimatedHeading>
                    </div>
                </div>
                <div className="horizontal-scroll-container no-scrollbar" style={{ overflow: 'hidden' }}>
                    <div className="scroll-wrapper" ref={scrollWrapperRef} style={{ display: 'flex', gap: '3rem', padding: '0 5vw' }}>
                        {[
                            { name: "JORDAN I", year: "1985", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop", tech: "AIR UNIT • LEATHER" },
                            { name: "JORDAN III", year: "1988", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop", tech: "ELEPHANT PRINT • VISIBLE AIR" },
                            { name: "JORDAN IV", year: "1989", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop", tech: "NETTING • FLIGHT" },
                            { name: "JORDAN XI", year: "1995", img: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop", tech: "PATENT LEATHER • CARBON" },
                            { name: "JORDAN XXXVIII", year: "2023", img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1000&auto=format&fit=crop", tech: "X-PLATE • ZOOM STROBEL" },
                            // Cloned for infinite loop
                            { name: "JORDAN I", year: "1985", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop", tech: "AIR UNIT • LEATHER" },
                            { name: "JORDAN III", year: "1988", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop", tech: "ELEPHANT PRINT • VISIBLE AIR" },
                            { name: "JORDAN IV", year: "1989", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop", tech: "NETTING • FLIGHT" },
                            { name: "JORDAN XI", year: "1995", img: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop", tech: "PATENT LEATHER • CARBON" },
                            { name: "JORDAN XXXVIII", year: "2023", img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1000&auto=format&fit=crop", tech: "X-PLATE • ZOOM STROBEL" }
                        ].map((item, idx) => (
                            <div key={idx} className="archive-card" style={{ flexShrink: 0, width: '320px' }}>
                                <div className="card-inner">
                                    <div className="archive-year">{item.year}</div>
                                    <div className="poster-overlay">
                                        <span className="tech-spec">{item.tech}</span>
                                    </div>
                                    <img src={item.img} alt={item.name} className="archive-img" />
                                    <div className="archive-footer">
                                        <AnimatedHeading as="h3" className="archive-name">{item.name}</AnimatedHeading>
                                        <span className="archive-btn">DISCOVER</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Custom Archives Cursor */}
                    <div className="custom-nav-cursor" ref={cursorRef}>
                        <div className="cursor-circle-inner"></div>
                    </div>
                </div>
            </section>

            {/* 4. FLIGHT LAB - Restored Pinning Section */}
            <section className="flight-lab" ref={flightLabRef}>
                <div className="lab-grid"></div>
                <div className="lab-title-bg">FUTURE</div>
                <div className="container lab-container">
                    <div className="lab-visual-area">
                        <div className="lab-shoe-blueprint">
                            <div className="scanner-line"></div>
                            <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000" alt="Blueprint" />
                        </div>
                        <div className="lab-specs">
                            <div className="lab-spec-card">
                                <FiZap className="spec-icon" />
                                <div className="spec-info">
                                    <AnimatedHeading as="h4">POWER</AnimatedHeading>
                                    <p>ZOOM STROBEL</p>
                                </div>
                            </div>
                            <div className="lab-spec-card">
                                <FiTarget className="spec-icon" />
                                <div className="spec-info">
                                    <AnimatedHeading as="h4">PRECISION</AnimatedHeading>
                                    <p>FLIGHTPLATE</p>
                                </div>
                            </div>
                            <div className="lab-spec-card">
                                <FiBox className="spec-icon" />
                                <div className="spec-info">
                                    <AnimatedHeading as="h4">LOCKDOWN</AnimatedHeading>
                                    <p>DYNAMIC FIT</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* 5. HERITAGE SECTION (Parallax) */}
            <section className="section heritage reveal-section">
                <div className="container">
                    <div className="heritage-grid">
                        <div className="h-img-box glass-effect">
                            <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000" alt="Bred" className="parallax-img" />
                        </div>
                        <div className="h-content">
                            <AnimatedHeading as="h1" className="hero-title">WHERE FLIGHT</AnimatedHeading>
                            <AnimatedHeading as="h1" className="hero-title outlined">MEETS PERFECTION</AnimatedHeading>
                            <p>
                                Banned by the league, embraced by the streets. The 'Bred' colorway changed
                                the game forever. It wasn't just a sneaker; it was a rebellion.
                            </p>
                            <button className="btn btn-outline-red">EXPLORE HISTORY</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. PRODUCT SHOWCASE */}
            <section className="section showcase reveal-section">
                <div className="container">
                    <div className="sh-header">
                        <AnimatedHeading className="title">THE NEXT <br />GENERATION</AnimatedHeading>
                        <Link to="/shop" className="btn btn-outline">VIEW ALL</Link>
                    </div>
                    <div className="sh-grid">
                        {nextGenProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. CRAFTSMANSHIP - NEW Detail Section */}
            <section className="section craftsmanship bg-dark reveal-section">
                <div className="container">
                    <div className="craft-grid">
                        <div className="craft-content">
                            <AnimatedHeading className="title">UNRIVALED <br /><span className="text-red">CRAFTSMANSHIP</span></AnimatedHeading>
                            <div className="feature-list">
                                <div className="feature-item">
                                    <AnimatedHeading as="h4">PREMIUM LEATHERS</AnimatedHeading>
                                    <p>Sourced from the finest tanneries for durability and luxurious feel.</p>
                                </div>
                                <div className="feature-item">
                                    <AnimatedHeading as="h4">PRECISION STITCHING</AnimatedHeading>
                                    <p>Every line is reinforced for high-intensity performance.</p>
                                </div>
                                <div className="feature-item">
                                    <AnimatedHeading as="h4">CARBON INNOVATION</AnimatedHeading>
                                    <p>Lightweight support structures for explosive movements.</p>
                                </div>
                            </div>
                        </div>
                        <div className="craft-visual">
                            <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000" alt="Detail" className="zoom-img" />
                            <div className="floating-label">CARBON FIBER PLATE</div>
                        </div>
                    </div>
                </div>
            </section>
            {/* 8. CINEMATIC GALLERY */}
            <section className="section-large gallery reveal-section">
                <div className="gallery-full">
                    <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2000" alt="Cinematic" />
                    <div className="gallery-overlay">
                        <AnimatedHeading className="g-title">UNSTOPPABLE</AnimatedHeading>
                    </div>
                </div>
            </section>

            {/* 9. REVIEWS SECTION */}
            <section className="featured-section section">
                <div className="container">
                    <AnimatedHeading className="section-title text-center">ICONIC SILHOUETTES</AnimatedHeading>
                    <div className="review-box glass-card">
                        <p className="quote cine-text">
                            "THE MOST COMFORTABLE AND STYLISH PERFORMANCE SHOE I'VE EVER OWNED. PERIOD."
                        </p>
                        <div className="author">
                            <img src="https://i.pravatar.cc/150?u=1" alt="User" />
                            <div>
                                <span className="name">MARCUS V.</span>
                                <span className="role">PRO ATHLETE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 11. MEMBER PORTAL - NEW Premium CTA */}
            <section className="section member-portal reveal-section">
                <div className="container">
                    <div className="portal-box glass-red-glow">
                        <div className="portal-content">
                            <span className="subtitle">EXCLUSIVE ACCESS</span>
                            <AnimatedHeading className="title">BECOME A MEMBER</AnimatedHeading>
                            <p>Unlock early access to drops, member-only events, and personalized recommendations.</p>
                            <div className="portal-btns">
                                <button className="btn btn-primary compact">JOIN NOW</button>
                                <button className="btn btn-outline compact">SIGN IN</button>
                            </div>
                        </div>
                        <div className="portal-visual">
                            <div className="glow-orb"></div>
                            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" alt="Member" className="floating-shoe-small" />
                        </div>
                    </div>
                </div>
            </section>


        </main >
    );
};

export default Home;
