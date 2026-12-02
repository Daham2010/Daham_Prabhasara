import React, { useEffect, useRef } from 'react';

const Hero3D = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resize = () => {
            const parent = canvas.parentElement;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = parent ? parent.clientWidth : 400;
            const h = parent ? parent.clientHeight : 400;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        // Icosahedron vertices & edges
        const phi = (1 + Math.sqrt(5)) / 2;
        const rawVertices = [
            [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
            [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
            [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
        ];
        const vertices = rawVertices.map(([x, y, z]) => {
            const len = Math.hypot(x, y, z);
            return [x / len, y / len, z / len];
        });

        const edges = [];
        for (let i = 0; i < vertices.length; i++) {
            for (let j = i + 1; j < vertices.length; j++) {
                const d = Math.hypot(
                    vertices[i][0] - vertices[j][0],
                    vertices[i][1] - vertices[j][1],
                    vertices[i][2] - vertices[j][2]
                );
                if (d < 1.1) edges.push([i, j]);
            }
        }

        const sparkles = Array.from({ length: 28 }, (_, i) => ({
            angle: (i / 28) * Math.PI * 2,
            radius: 1.3 + Math.random() * 0.55,
            speed: 0.004 + Math.random() * 0.006,
            yOffset: (Math.random() - 0.5) * 1.4,
            color: i % 2 === 0 ? '#38bdf8' : '#a855f7'
        }));

        let angleY = 0;
        let angleX = 0.3;
        const pointer = { x: 0, y: 0 };

        const handlePointerMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
            pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
        };

        window.addEventListener('resize', resize);
        canvas.addEventListener('mousemove', handlePointerMove);

        const project = ([x, y, z], w, h, scale) => {
            const dist = 3.5;
            const factor = dist / (dist - z);
            return [
                w / 2 + x * scale * factor,
                h / 2 + y * scale * factor,
                z
            ];
        };

        const rotatePoint = ([x, y, z], ax, ay) => {
            const cosY = Math.cos(ay);
            const sinY = Math.sin(ay);
            const x1 = x * cosY - z * sinY;
            const z1 = x * sinY + z * cosY;

            const cosX = Math.cos(ax);
            const sinX = Math.sin(ax);
            const y2 = y * cosX - z1 * sinX;
            const z2 = y * sinX + z1 * cosX;

            return [x1, y2, z2];
        };

        const render = (time) => {
            const w = canvas.clientWidth || 400;
            const h = canvas.clientHeight || 400;
            const scale = Math.min(w, h) * 0.28;

            ctx.clearRect(0, 0, w, h);

            angleY += 0.008;
            angleX += (0.35 + pointer.y * 0.6 - angleX) * 0.05;
            const currentY = angleY + pointer.x;

            // Central ambient glow
            const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, scale * 1.6);
            grad.addColorStop(0, 'rgba(99, 102, 241, 0.35)');
            grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.12)');
            grad.addColorStop(1, 'rgba(5, 5, 10, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, scale * 1.6, 0, Math.PI * 2);
            ctx.fill();

            // Orbiting energy rings
            ctx.save();
            ctx.translate(w / 2, h / 2);
            ctx.rotate(time * 0.0004);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, scale * 1.45, scale * 0.42, 0.4, 0, Math.PI * 2);
            ctx.stroke();

            ctx.rotate(-time * 0.0007);
            ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
            ctx.beginPath();
            ctx.ellipse(0, 0, scale * 1.6, scale * 0.48, -0.6, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Project outer wireframe icosahedron
            const rotatedOuter = vertices.map((v) => rotatePoint(v, angleX, currentY));
            const projectedOuter = rotatedOuter.map((v) => project(v, w, h, scale));

            // Project inner core (smaller, counter-rotating)
            const rotatedInner = vertices.map((v) => rotatePoint(v, -angleX * 0.8, -currentY * 1.2));
            const projectedInner = rotatedInner.map((v) => project(v, w, h, scale * 0.58));

            // Draw outer edges
            for (const [i, j] of edges) {
                const [x1, y1, z1] = projectedOuter[i];
                const [x2, y2, z2] = projectedOuter[j];
                const depthAlpha = Math.max(0.2, Math.min(0.95, (z1 + z2 + 2) * 0.3));
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = `rgba(129, 140, 248, ${depthAlpha})`;
                ctx.lineWidth = 1.6;
                ctx.stroke();
            }

            // Draw inner core edges
            for (const [i, j] of edges) {
                const [x1, y1] = projectedInner[i];
                const [x2, y2] = projectedInner[j];
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
                ctx.lineWidth = 1.1;
                ctx.stroke();
            }

            // Draw glowing vertices
            for (const [x, y, z] of projectedOuter) {
                const r = Math.max(2, (z + 1.5) * 1.8);
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fillStyle = '#c7d2fe';
                ctx.fill();
            }

            // Draw orbiting sparkles
            for (const s of sparkles) {
                s.angle += s.speed;
                const sx = Math.cos(s.angle) * s.radius;
                const sz = Math.sin(s.angle) * s.radius;
                const [px, py] = project([sx, s.yOffset, sz], w, h, scale);
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fillStyle = s.color;
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
            canvas.removeEventListener('mousemove', handlePointerMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-label="Interactive 3D DahaXUI Holographic Core"
            style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }}
        />
    );
};

export default Hero3D;
