import React, { useEffect, useRef } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiArrowRight } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedHeading from '../components/AnimatedHeading';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const heroRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Entrance Animation
            gsap.from('.about-hero-bg-text', {
                y: 100,
                opacity: 0,
                duration: 1.5,
                ease: "power4.out"
            });

            gsap.from('.about-hero-title span', {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "power3.out",
                delay: 0.5
            });

            gsap.from('.hero-badge', {
                scale: 0,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)",
                delay: 1
            });

            gsap.from('.hero-stat-pill', {
                x: -30,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "power2.out",
                delay: 1.2
            });

            // Parallax Scroll for Background Text
            gsap.to('.about-hero-bg-text', {
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                },
                y: 150,
                opacity: 0.05
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const team = [
        { name: 'MICHAEL JORDAN', role: 'THE GOAT', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000' },
        { name: 'TINKER HATFIELD', role: 'LEGENDARY DESIGNER', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000' },
        { name: 'THE FLIGHT TEAM', role: 'INNOVATION HUB', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000' },
    ];

    return (
        <div className="about">
            {/* Original Hero Section */}
            <section className="about-hero" ref={heroRef}>
                <div className="about-hero-bg-text">LEGACY</div>
                <div className="about-hero-visual-overlay"></div>

                <div className="about-hero-content container" ref={contentRef}>
                    <div className="hero-top-meta">
                        <span className="hero-badge">EST. 1985</span>
                        <div className="hero-stat-group">
                            <div className="hero-stat-pill">
                                <span className="stat-num">38+</span>
                                <span className="stat-label">YEARS</span>
                            </div>
                            <div className="hero-stat-pill">
                                <span className="stat-num">Global</span>
                                <span className="stat-label">REACH</span>
                            </div>
                        </div>
                    </div>

                    <h1 className="about-hero-title">
                        <span>WHERE</span> <span>FLIGHT</span><br />
                        <span className="text-outline">MEETS</span> <span>PERFECTION</span>
                    </h1>

                    <div className="about-hero-description">
                        <p>SINCE THE FIRST WINGS TOOK FLIGHT IN 1985, WE HAVE BEEN REDEFINING THE LIMITS OF HUMAN POTENTIAL AND STYLE.</p>
                        <div className="hero-cta">
                            <button className="about-cta-btn">
                                OUR STORY <FiArrowRight />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="about-hero-scroll-indicator">
                    <span className="scroll-line"></span>
                    <span className="scroll-text">DISCOVER</span>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission section">
                <div className="container">
                    <div className="mission-content">
                        <div className="mission-text">
                            <AnimatedHeading className="section-title">THE FLIGHT PHILOSOPHY</AnimatedHeading>
                            <p>
                                IN 1985, A ROOKIE STEPPED ONTO THE COURT IN A PAIR OF RED AND BLACK SHOES THAT WOULD CHANGE THE WORLD. BANNED BY THE LEAGUE, EMBRACED BY THE STREETS. JORDAN BRAND IS BUILT ON THE DEFIANCE OF LIMITS.
                            </p>
                            <p>
                                WE DON'T JUST SELL SHOES. WE SELL THE RELENTLESS PURSUIT OF GREATNESS. EVERY STITCH, EVERY AIR UNIT, AND EVERY COLORWAY IS CRAFTED FOR THOSE WHO DARE TO FLY.
                            </p>
                        </div>
                        <div className="mission-values">
                            <div className="value-card">
                                <AnimatedHeading as="h3">PERFORMANCE</AnimatedHeading>
                                <p>ENGINEERED FOR THE HIGHEST LEVEL OF ATHLETIC EXCELLENCE.</p>
                            </div>
                            <div className="value-card">
                                <AnimatedHeading as="h3">CULTURE</AnimatedHeading>
                                <p>DEFINING THE STREETWEAR AESTHETIC FOR GENERATIONS.</p>
                            </div>
                            <div className="value-card">
                                <AnimatedHeading as="h3">LEGACY</AnimatedHeading>
                                <p>CARRYING THE TORCH OF THE GREATEST TO EVER PLAY THE GAME.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team section-large">
                <div className="container">
                    <div className="section-header">
                        <AnimatedHeading className="section-title">Meet Our Team</AnimatedHeading>
                        <p className="section-subtitle">
                            The creative minds behind AEROFLIGHT
                        </p>
                    </div>
                    <div className="team-grid">
                        {team.map((member, index) => (
                            <div key={index} className="team-card">
                                <div className="team-image-wrapper">
                                    <img src={member.image} alt={member.name} className="team-image" />
                                    <div className="team-overlay"></div>
                                </div>
                                <div className="team-info">
                                    <AnimatedHeading as="h3" className="team-name">{member.name}</AnimatedHeading>
                                    <p className="team-role">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="timeline section-large">
                <div className="container">
                    <AnimatedHeading className="section-title text-center">THE FLIGHT TIMELINE</AnimatedHeading>
                    <div className="timeline-items">
                        <div className="timeline-item">
                            <div className="timeline-year">1985</div>
                            <div className="timeline-content">
                                <AnimatedHeading as="h3">AIR JORDAN I</AnimatedHeading>
                                <p>THE SHOE THAT STARTED IT ALL. THE LEAGUE BANNED IT. THE STREETS LOVED IT.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">1988</div>
                            <div className="timeline-content">
                                <AnimatedHeading as="h3">AIR JORDAN III</AnimatedHeading>
                                <p>THE DEBUT OF THE JUMPMAN LOGO AND THE ICONIC ELEPHANT PRINT.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">1995</div>
                            <div className="timeline-content">
                                <AnimatedHeading as="h3">AIR JORDAN XI</AnimatedHeading>
                                <p>PATENT LEATHER HITS THE COURT. THE CONCORD REVOLUTION.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">TODAY</div>
                            <div className="timeline-content">
                                <AnimatedHeading as="h3">BEYOND THE ARC</AnimatedHeading>
                                <p>CONTINUING THE LEGACY WITH THE NEXT GENERATION OF FLIGHT.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
