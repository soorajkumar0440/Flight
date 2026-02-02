import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import AnimatedHeading from './AnimatedHeading';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container container">
                {/* Top Section */}
                <div className="footer-top">
                    {/* Brand Section */}
                    <div className="footer-section brand-col">
                        <AnimatedHeading as="h3" className="footer-brand">
                            <span className="brand-text">JORDAN</span>
                        </AnimatedHeading>
                        <p className="footer-description">
                            Engineered for those who fly. The official store for premium Jordan basketball heritage and future performance.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="social-link" aria-label="Instagram">
                                <FiInstagram />
                            </a>
                            <a href="#" className="social-link" aria-label="Facebook">
                                <FiFacebook />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <FiTwitter />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <AnimatedHeading as="h4" className="footer-title">Quick Links</AnimatedHeading>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/shop">Shop</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="footer-section">
                        <AnimatedHeading as="h4" className="footer-title">Categories</AnimatedHeading>
                        <ul className="footer-links">
                            <li><Link to="/shop?category=men">Men's Collection</Link></li>
                            <li><Link to="/shop?category=women">Women's Collection</Link></li>
                            <li><Link to="/shop?category=accessories">Accessories</Link></li>
                            <li><Link to="/shop?category=new">New Arrivals</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-section">
                        <AnimatedHeading as="h4" className="footer-title">Contact Us</AnimatedHeading>
                        <ul className="footer-contact">
                            <li>
                                <FiMapPin />
                                <span>123 Fashion Street, NY 10001</span>
                            </li>
                            <li>
                                <FiPhone />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li>
                                <FiMail />
                                <span>hello@luxethreads.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-section">
                        <AnimatedHeading as="h4" className="footer-title">Newsletter</AnimatedHeading>
                        <p className="newsletter-text">Subscribe to get exclusive offers and updates.</p>
                        <form className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="newsletter-input"
                                required
                            />
                            <button type="submit" className="newsletter-btn">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} LuxeThreads. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>

            {/* Decorative Gradient */}
            <div className="footer-gradient"></div>
        </footer>
    );
};

export default Footer;
