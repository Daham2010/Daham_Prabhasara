import React, { useEffect, useRef } from 'react';

const Background3D = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
        const colors = ['#6366f1', '#818cf8', '#a855f7', '#38bdf8'];
        const particles = Array.from({ length: 110 }, () => ({
            x: (Math.random() - 0.5) * 2,
            y: (Math.random() - 0.5) * 2,
            z: Math.random() * 1.8 + 0.2,
            radius: Math.random() * 1.8 + 0.6,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 0.0004,
            vy: (Math.random() - 0.5) * 0.0004,
        }));

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouse.targetX = (e.clientX / width - 0.5) * 0.25;
            mouse.targetY = (e.clientY / height - 0.5) * 0.25;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        const render = () => {
            mouse.x += (mouse.targetX - mouse.x) * 0.04;
            mouse.y += (mouse.targetY - mouse.y) * 0.04;

            ctx.clearRect(0, 0, width, height);

            const cx = width / 2;
            const cy = height / 2;
            const projected = [];

            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x > 1.2) p.x = -1.2;
                if (p.x < -1.2) p.x = 1.2;
                if (p.y > 1.2) p.y = -1.2;
                if (p.y < -1.2) p.y = 1.2;

                const px = cx + ((p.x - mouse.x / p.z) * width * 0.6) / p.z;
                const py = cy + ((p.y - mouse.y / p.z) * height * 0.6) / p.z;
                const size = p.radius / p.z;

                projected.push({ x: px, y: py, size, color: p.color, z: p.z });

                ctx.beginPath();
                ctx.arc(px, py, size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = Math.min(0.85, 1.1 - p.z * 0.45);
                ctx.fill();
            }

            // Subtle neural connections for nearby particles
            ctx.lineWidth = 0.6;
            for (let i = 0; i < projected.length; i++) {
                for (let j = i + 1; j < projected.length; j++) {
                    const dx = projected[i].x - projected[j].x;
                    const dy = projected[i].y - projected[j].y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(projected[i].x, projected[i].y);
                        ctx.lineTo(projected[j].x, projected[j].y);
                        ctx.strokeStyle = '#6366f1';
                        ctx.globalAlpha = (1 - dist / 110) * 0.14;
                        ctx.stroke();
                    }
                }
            }

            ctx.globalAlpha = 1;
            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{ width: '100%', height: '100%', display: 'block' }}
        />
    );
};

export default Background3D;
