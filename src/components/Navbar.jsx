import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiMenu, FiX, FiSearch, FiUser, FiArrowRight } from 'react-icons/fi';
import gsap from 'gsap';
import AuthModal from './AuthModal';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const { cartCount } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const navRef = useRef(null);
    const menuRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);

        // Entrance Animation
        const tl = gsap.timeline();
        tl.fromTo('.nav-item-anim',
            {
                y: -20,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                stagger: 0.1,
                duration: 0.8,
                ease: "power3.out",
                delay: 0.5
            }
        );

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Spotlight Effect Logic
    const handleMouseMove = (e) => {
        if (!navRef.current) return;
        const nav = navRef.current;
        const rect = nav.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        nav.style.setProperty('--mouse-x', `${x}px`);
        nav.style.setProperty('--mouse-y', `${y}px`);
    };

    // GSAP Animation removed for Mobile Menu - handled by CSS for cleaner 'Compact' effect
    // We only keep the scroll lock if needed, but for a small dropdown, it might not be necessary.
    // Let's keep it simple.

    useEffect(() => {
        if (menuOpen) {
            // GSAP stagger animation for mobile links
            gsap.fromTo('.m-link-item',
                { x: 30, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: "power3.out",
                    delay: 0.2
                }
            );
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [menuOpen]);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            ref={navRef}
            onMouseMove={handleMouseMove}
        >
            <div className="navbar-container">
                {/* Logo */}
                <Link to="/" className="logo-link nav-item-anim">
                    <div className="logo-icon-wrapper">
                        <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22 7L14 2L6 7L2 5V9L6 11V18L2 16V20L10 24L18 20L22 22V18L18 16V9L22 11V7Z" fill="url(#logoGradient)" />
                            <defs>
                                <linearGradient id="logoGradient" x1="2" y1="2" x2="22" y2="24" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#ff0040" />
                                    <stop offset="100%" stopColor="#ff6b9d" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <div className="logo-text">
                        <span className="logo-brand">FLIGHT</span>
                        <span className="logo-tagline">Premium</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="nav-center-wrapper">
                    {navLinks.map((link, index) => (
                        <Link
                            key={index}
                            to={link.path}
                            className={`nav-link nav-item-anim ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            <span className="nav-link-text">{link.name}</span>
                            <span className="nav-link-glow"></span>
                        </Link>
                    ))}
                </div>

                {/* Right Side Icons */}
                <div className="nav-right nav-item-anim">
                    <button className="nav-action-btn" aria-label="Search">
                        <FiSearch />
                    </button>
                    <Link to="/cart" className="nav-action-btn">
                        <div className="cart-icon-wrapper">
                            <FiShoppingCart />
                            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                        </div>
                    </Link>
                    <button className="navbar-user-btn" onClick={() => setAuthModalOpen(true)}>
                        <FiUser />
                        <span>ACCOUNT</span>
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
                {/* Mobile Menu Overlay */}
                <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`} ref={menuRef}>
                    <div className="mobile-menu-blur" onClick={() => setMenuOpen(false)}></div>
                    <div className="mobile-menu-content">
                        <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close Menu">
                            <FiX />
                        </button>

                        <div className="mobile-menu-header">
                            <span className="mobile-menu-title">NAVIGATION</span>
                            <div className="mobile-menu-line"></div>
                        </div>

                        <ul className="mobile-links">
                            {navLinks.map((link, index) => (
                                <li key={index} className="m-link-item">
                                    <Link
                                        to={link.path}
                                        className={location.pathname === link.path ? 'active' : ''}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        <span className="m-link-num">0{index + 1}</span>
                                        <span className="m-link-text">{link.name}</span>
                                        <FiArrowRight className="m-link-arrow" />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="mobile-menu-footer">
                            <div className="mobile-socials">
                                <a href="#" className="mobile-social-link">INSTAGRAM</a>
                                <a href="#" className="mobile-social-link">TWITTER</a>
                            </div>
                            <button className="mobile-account-btn" onClick={() => { setMenuOpen(false); setAuthModalOpen(true); }}>
                                <FiUser /> ACCOUNT ACCESS
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Auth Modal */}
            {/* Auth Modal */}
            <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
        </nav>
    );

};

export default Navbar;
