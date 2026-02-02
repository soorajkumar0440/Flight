import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let particles = [];
        const particleCount = 120; // Increased for richer feel
        const connectDistance = 15000;
        const mouse = { x: null, y: null, radius: 200 };

        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            init();
        };

        class Particle {
            constructor(x, y, size, color) {
                this.x = x;
                this.y = y;
                this.size = size;
                this.color = color;
                // Velocity based on size for parallax effect
                this.baseVelocityX = (Math.random() * 1.5 - 0.75) * (size / 2);
                this.baseVelocityY = (Math.random() * 1.5 - 0.75) * (size / 2);
                this.velocityX = this.baseVelocityX;
                this.velocityY = this.baseVelocityY;
                this.friction = 0.95; // For smooth cursor interaction
                this.density = (Math.random() * 30) + 1;
            }

            draw() {
                // High-performance glow effect
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;

                // Add a subtle glow for larger particles
                if (this.size > 2) {
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = 'rgba(255, 34, 34, 0.8)';
                } else {
                    ctx.shadowBlur = 0;
                }

                ctx.fill();
                ctx.shadowBlur = 0; // Reset for performance
            }

            update() {
                // Bounce off edges
                if (this.x > canvas.width || this.x < 0) {
                    this.baseVelocityX = -this.baseVelocityX;
                    this.velocityX = this.baseVelocityX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.baseVelocityY = -this.baseVelocityY;
                    this.velocityY = this.baseVelocityY;
                }

                // Smooth Mouse Interaction
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const directionX = (dx / distance) * force * this.density * 0.4;
                    const directionY = (dy / distance) * force * this.density * 0.4;

                    this.velocityX += directionX;
                    this.velocityY += directionY;
                } else {
                    // Gradual return to base velocity
                    this.velocityX += (this.baseVelocityX - this.velocityX) * 0.05;
                    this.velocityY += (this.baseVelocityY - this.velocityY) * 0.05;
                }

                this.x += this.velocityX;
                this.y += this.velocityY;

                // Apply friction to mouse movement
                this.velocityX *= this.friction;
                this.velocityY *= this.friction;

                this.draw();
            }
        }

        const init = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                let size = (Math.random() * 3) + 0.5;
                let x = Math.random() * canvas.width;
                let y = Math.random() * canvas.height;
                let color = 'rgba(255, 34, 34, 0.7)'; // Brand Red
                particles.push(new Particle(x, y, size, color));
            }
        };

        const connect = () => {
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distanceSquared = dx * dx + dy * dy;

                    if (distanceSquared < connectDistance) {
                        let opacity = 1 - (distanceSquared / connectDistance);
                        // Use the color of the first particle for the connection
                        let baseColor = particles[a].color.replace('0.7)', '0)');
                        let strokeColor = particles[a].color.replace('0.7)', `${opacity * 0.3})`);

                        ctx.strokeStyle = strokeColor;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            // Trail effect: clear with semi-transparent black
            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            connect();
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
            }
        };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        window.addEventListener('resize', resizeCanvas);
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseleave', handleMouseLeave);

        resizeCanvas();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="particle-canvas" />;
};

export default ParticleBackground;
