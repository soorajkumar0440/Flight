import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './HomeRollingTitle.css';

const HomeRollingTitle = () => {
    const tubeRef = useRef(null);
    const phrases = ["BORN TO", "FLY HIGH", "AEROFLIGHT", "URBAN LEGEND"];

    useEffect(() => {
        const lines = tubeRef.current.querySelectorAll('.home-rolling-line');
        const depth = -150;
        const transformOrigin = `50% 50% ${depth}px`;

        gsap.set(lines, { perspective: 800, transformStyle: "preserve-3d" });

        const tl = gsap.timeline({ repeat: -1 });
        const animTime = 3;
        const staggerTime = 1.2;

        lines.forEach((line, index) => {
            const chars = line.querySelectorAll('.char');

            tl.fromTo(
                chars,
                {
                    rotationX: -90,
                    opacity: 0,
                    z: -50,
                    filter: "blur(5px)"
                },
                {
                    rotationX: 90,
                    opacity: 1,
                    z: 0,
                    filter: "blur(0px)",
                    stagger: 0.05,
                    duration: animTime,
                    ease: "power2.inOut",
                    transformOrigin,
                },
                index * staggerTime
            );
        });

    }, []);

    const splitText = (text) => {
        return text.split('').map((char, i) => (
            <span key={i} className="char">
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));
    };

    return (
        <div className="home-rolling-title-wrapper" ref={tubeRef}>
            <div className="home-tube">
                {phrases.map((phrase, index) => (
                    <h1 key={index} className={`home-rolling-line line-${index + 1}`}>
                        {index === 1 ? (
                            <span className="text-red italic">{splitText(phrase)}</span>
                        ) : (
                            splitText(phrase)
                        )}
                    </h1>
                ))}
            </div>
        </div>
    );
};

export default HomeRollingTitle;
