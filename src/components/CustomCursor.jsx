import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
    const mainCursorRef = useRef(null);
    const follower1Ref = useRef(null);
    const follower2Ref = useRef(null);
    const follower3Ref = useRef(null);

    useEffect(() => {
        const mainCursor = mainCursorRef.current;
        const followers = [follower1Ref.current, follower2Ref.current, follower3Ref.current];

        const onMouseMove = (e) => {
            const { clientX: x, clientY: y } = e;

            // Main cursor moves instantly
            gsap.to(mainCursor, {
                x,
                y,
                duration: 0.1,
            });

            // Followers trail with different delays
            followers.forEach((follower, index) => {
                gsap.to(follower, {
                    x,
                    y,
                    duration: 0.4 + index * 0.1,
                    ease: 'power3.out',
                });
            });
        };

        const handleHover = (e) => {
            const target = e.currentTarget;
            const rect = target.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Magnetic Effect: Scale up and wrap the element
            gsap.to(followers, {
                scale: 2.5,
                borderColor: 'rgba(255, 34, 34, 1)',
                backgroundColor: 'rgba(255, 34, 34, 0.1)',
                duration: 0.4,
                stagger: 0.05,
            });

            gsap.to(mainCursor, {
                scale: 0,
                duration: 0.2,
            });
        };

        const handleHoverExit = () => {
            gsap.to(followers, {
                scale: 1,
                borderColor: 'rgba(255, 34, 34, 0.4)',
                backgroundColor: 'transparent',
                duration: 0.4,
                stagger: 0.05,
            });

            gsap.to(mainCursor, {
                scale: 1,
                duration: 0.2,
            });
        };

        const onMouseDown = () => {
            gsap.to([mainCursor, ...followers], {
                scale: 0.7,
                duration: 0.2,
            });
        };

        const onMouseUp = () => {
            gsap.to([mainCursor, ...followers], {
                scale: 1,
                duration: 0.2,
            });
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        const interactiveElements = document.querySelectorAll('a, button, .cursor-magnetic');
        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', handleHover);
            el.addEventListener('mouseleave', handleHoverExit);
        });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            interactiveElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleHover);
                el.removeEventListener('mouseleave', handleHoverExit);
            });
        };
    }, []);

    // Don't render on touch devices
    if (typeof window !== 'undefined' && 'ontouchstart' in window) {
        return null;
    }

    return (
        <div className="custom-cursor-container">
            <div className="cursor-trail follower-3" ref={follower3Ref}></div>
            <div className="cursor-trail follower-2" ref={follower2Ref}></div>
            <div className="cursor-trail follower-1" ref={follower1Ref}></div>
            <div className="main-cursor" ref={mainCursorRef}></div>
        </div>
    );
};

export default CustomCursor;
