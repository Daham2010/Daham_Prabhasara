import React, { useEffect, useState } from 'react';

const CursorGlow = () => {
    const [pos, setPos] = useState({ x: -500, y: -500 });
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (isTouch) return;

        const handleMove = (e) => {
            setPos({ x: e.clientX, y: e.clientY });
            if (!visible) setVisible(true);
        };

        const handleLeave = () => setVisible(false);

        window.addEventListener('mousemove', handleMove, { passive: true });
        document.addEventListener('mouseleave', handleLeave);

        return () => {
            window.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseleave', handleLeave);
        };
    }, [visible]);

    if (!visible) return null;

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: 2,
                background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.11), rgba(56, 189, 248, 0.04) 40%, transparent 70%)`,
                transition: 'opacity 0.25s ease',
            }}
        />
    );
};

export default CursorGlow;
