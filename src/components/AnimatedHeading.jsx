import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

const AnimatedHeading = ({ children, className = '', as: Tag = 'h2', delay = 0 }) => {
    const headingRef = useRef(null);

    useEffect(() => {
        const element = headingRef.current;
        if (!element) return;

        let split;

        const init = () => {
            if (split) {
                split.revert();
            }

            // Small delay to ensure DOM and fonts are ready
            split = new SplitType(element, { types: 'lines,words' });

            split.lines.forEach(line => {
                const wrapper = document.createElement('div');
                wrapper.className = 'line-wrapper';
                wrapper.style.overflow = 'hidden';
                wrapper.style.display = 'block';
                line.parentNode.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });

            gsap.from(split.lines, {
                y: 50,
                opacity: 0,
                rotateX: -20,
                skewY: 7,
                duration: 1.2,
                stagger: 0.15,
                ease: "power4.out",
                delay: delay,
                scrollTrigger: {
                    trigger: element,
                    start: "top bottom-=50",
                    toggleActions: "play none none reverse",
                    // Refresh trigger on refresh
                    invalidateOnRefresh: true
                }
            });
        };

        // Use a slight timeout to wait for fonts/layout
        const timeout = setTimeout(init, 100);

        // Handle resize
        const handleResize = () => {
            init();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearTimeout(timeout);
            window.removeEventListener('resize', handleResize);
            if (split) split.revert();
        };
    }, [delay]);

    return (
        <Tag ref={headingRef} className={`${className} animated-heading`}>
            {children}
        </Tag>
    );
};

export default AnimatedHeading;
