import React, { useState, useEffect, useRef } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiArrowRight, FiActivity } from 'react-icons/fi';
import gsap from 'gsap';
import AnimatedHeading from '../components/AnimatedHeading';
import './Contact.css';

const Contact = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-hero-bg-text', {
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            });

            gsap.from('.contact-hero-title span', {
                y: 40,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "power4.out",
                delay: 0.3
            });

            gsap.from('.support-pill', {
                x: -20,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.8
            });

            gsap.from('.hero-visual-element', {
                scale: 0.8,
                opacity: 0,
                duration: 1.5,
                ease: "elastic.out(1, 0.75)",
                delay: 1
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact">
            {/* Redesigned Hero Section */}
            <section className="contact-hero" ref={heroRef}>
                <div className="contact-hero-bg-text">SUPPORT</div>
                <div className="contact-hero-gradient"></div>

                <div className="contact-hero-content container">
                    <div className="contact-hero-grid">
                        <div className="hero-text-side">
                            <div className="hero-meta-tabs">
                                <div className="support-pill active">
                                    <FiActivity /> ORDERS
                                </div>
                                <div className="support-pill">
                                    <FiSend /> ENQUIRIES
                                </div>
                            </div>

                            <h1 className="contact-hero-title">
                                <span>ELEVATE</span><br />
                                <span className="text-red-italic">YOUR</span> <span>FLIGHT</span>
                            </h1>

                            <p className="contact-hero-subtitle-modern">
                                NEED ASSISTANCE OR HAVE A QUESTION? OUR ELITE SUPPORT TEAM IS READY TO HELP YOU REACH NEW HEIGHTS.
                            </p>

                            <div className="hero-contact-quick">
                                <span className="quick-label">RESPONSE TIME:</span>
                                <span className="quick-value">&lt; 2 HOURS</span>
                            </div>
                        </div>

                        <div className="hero-visual-side">
                            <div className="hero-visual-element">
                                <div className="visual-circle-glow"></div>
                                <div className="visual-content">
                                    <span className="visual-tag">24/7</span>
                                    <AnimatedHeading as="h3">ELITE<br />SUPPORT</AnimatedHeading>
                                    <p>ALWAYS ON STANDBY</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-hero-bottom-bar">
                    <div className="container">
                        <div className="bar-items">
                            <span>WHATSAPP SUPPORT</span>
                            <span>LIVE CHAT</span>
                            <span>EMAIL DIRECT</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Content */}
            <section className="contact-content section">
                <div className="container">
                    <div className="contact-layout">
                        {/* Contact Information */}
                        <div className="contact-info">
                            <AnimatedHeading className="section-title">Contact Information</AnimatedHeading>
                            <p className="contact-intro">
                                Have a question or need assistance? Our team is here to help you.
                            </p>

                            <div className="info-cards">
                                <div className="info-card">
                                    <div className="info-icon">
                                        <FiMapPin />
                                    </div>
                                    <div className="info-content">
                                        <AnimatedHeading as="h3">Address</AnimatedHeading>
                                        <p>123 Fashion Street<br />New York, NY 10001</p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <div className="info-icon">
                                        <FiPhone />
                                    </div>
                                    <div className="info-content">
                                        <AnimatedHeading as="h3">Phone</AnimatedHeading>
                                        <p>+1 (555) 123-4567<br />Mon-Fri, 9AM-6PM EST</p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <div className="info-icon">
                                        <FiMail />
                                    </div>
                                    <div className="info-content">
                                        <AnimatedHeading as="h3">Email</AnimatedHeading>
                                        <p>support@jordan.com<br />press@jordan.com</p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <div className="info-icon">
                                        <FiClock />
                                    </div>
                                    <div className="info-content">
                                        <AnimatedHeading as="h3">Business Hours</AnimatedHeading>
                                        <p>Monday - Friday: 9AM - 6PM<br />Saturday: 10AM - 4PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <AnimatedHeading className="section-title">Send us a Message</AnimatedHeading>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="How can we help?"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Your message here..."
                                        rows="6"
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary">
                                    <FiSend /> Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
