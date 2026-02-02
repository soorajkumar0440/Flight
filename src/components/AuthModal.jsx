import React, { useState, useEffect, useRef } from 'react';
import { FiX, FiMail, FiLock, FiUser } from 'react-icons/fi';
import gsap from 'gsap';
import AnimatedHeading from './AnimatedHeading';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState('login');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const contentRef = useRef(null);
    const overlayRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';

            const tl = gsap.timeline();

            // Animate overlay
            tl.fromTo(overlayRef.current,
                { opacity: 0, backdropFilter: "blur(0px)" },
                { opacity: 1, backdropFilter: "blur(15px)", duration: 0.5, ease: "power2.out" }
            );

            // Animate content
            tl.fromTo(contentRef.current,
                {
                    opacity: 0,
                    y: 20,
                    scale: 0.95,
                    filter: "blur(10px)"
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 0.6,
                    ease: "power3.out"
                },
                "-=0.3"
            );

            // Add escape key listener
            const handleEscape = (e) => {
                if (e.key === 'Escape') {
                    onClose();
                }
            };
            window.addEventListener('keydown', handleEscape);

            return () => {
                window.removeEventListener('keydown', handleEscape);
            };
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (activeTab === 'login') {
            console.log('Login:', { email: formData.email, password: formData.password });
        } else {
            console.log('Register:', formData);
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target.classList.contains('auth-modal-overlay')) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="auth-modal-overlay" onClick={handleOverlayClick} ref={overlayRef}>
            <div className="auth-modal-content" ref={contentRef}>
                <button className="auth-close-btn" onClick={onClose}>
                    <FiX />
                </button>

                <div className="auth-header">
                    <AnimatedHeading className="auth-title">
                        <span className="text-white">FLIGHT</span>
                        <span className="text-red">Premium</span>
                    </AnimatedHeading>
                    <p className="auth-subtitle">Welcome to the family</p>
                </div>

                {/* Tab Switcher */}
                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
                        onClick={() => setActiveTab('login')}
                    >
                        Login
                    </button>
                    <button
                        className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
                        onClick={() => setActiveTab('register')}
                    >
                        Register
                    </button>
                </div>

                {/* Forms */}
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-form-scrollable">
                        {activeTab === 'register' && (
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <div className="input-wrapper">
                                    <FiUser className="input-icon" />
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <div className="input-wrapper">
                                <FiMail className="input-icon" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <div className="input-wrapper">
                                <FiLock className="input-icon" />
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                        </div>

                        {activeTab === 'register' && (
                            <div className="form-group">
                                <label htmlFor="confirmPassword">Confirm Password</label>
                                <div className="input-wrapper">
                                    <FiLock className="input-icon" />
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirm your password"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'login' && (
                            <div className="form-options">
                                <label className="remember-me">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="forgot-password">Forgot Password?</a>
                            </div>
                        )}
                    </div>

                    <div className="auth-form-footer">
                        <button type="submit" className="auth-submit-btn btn-primary">
                            {activeTab === 'login' ? 'Sign In' : 'Create Account'}
                        </button>
                    </div>
                </form>

                <div className="auth-footer">
                    <p>
                        {activeTab === 'login' ? "Don't have an account? " : "Already have an account? "}
                        <button
                            className="auth-link"
                            onClick={() => setActiveTab(activeTab === 'login' ? 'register' : 'login')}
                        >
                            {activeTab === 'login' ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
