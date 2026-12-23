import { useEffect, useRef, useState } from 'react';

export default function CurvedGallery3D({ items }) {
  const [phase, setPhase] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [cardDims, setCardDims] = useState({ w: 320, h: 440, radius: 840, zOffset: 170 });

  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const dragRef = useRef({ active: false, lastX: 0 });

  const loopedItems = [...items, ...items];
  const total = loopedItems.length;

  useEffect(() => {
    const updateDims = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        setCardDims({ w: 215, h: 295, radius: 540, zOffset: 110 });
      } else if (vw < 1024) {
        setCardDims({ w: 260, h: 360, radius: 680, zOffset: 140 });
      } else {
        setCardDims({ w: 320, h: 440, radius: 840, zOffset: 170 });
      }
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  useEffect(() => {
    const tick = (time) => {
      if (lastTimeRef.current !== null && !dragRef.current.active) {
        const dt = (time - lastTimeRef.current) / 1000;
        const speed = hovered ? 0.035 : 0.16; // slow down smoothly on hover
        setPhase((prev) => (prev + dt * speed) % total);
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hovered, total]);

  const handlePointerDown = (e) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    setPhase((prev) => (prev - dx * 0.004 + total) % total);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        handlePointerUp();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative w-full h-[330px] sm:h-[400px] lg:h-[470px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      style={{ perspective: '920px' }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {loopedItems.map((src, idx) => {
          let d = (idx - phase) % total;
          if (d > total / 2) d -= total;
          if (d < -total / 2) d += total;

          const angleDeg = d * 24;
          if (Math.abs(angleDeg) > 88) return null;

          const angleRad = (angleDeg * Math.PI) / 180;
          const x = cardDims.radius * Math.sin(angleRad);
          const z = cardDims.radius * (1 - Math.cos(angleRad)) - cardDims.zOffset;
          const rotateY = -angleDeg;

          return (
            <div
              key={`${src}-${idx}`}
              className="absolute overflow-hidden rounded-[2px] shadow-2xl"
              style={{
                width: `${cardDims.w}px`,
                height: `${cardDims.h}px`,
                transform: `translate3d(${x}px, 0px, ${z}px) rotateY(${rotateY}deg)`,
                zIndex: Math.round(10 + Math.abs(d) * 10),
              }}
            >
              <img
                src={src}
                alt={`Custom Challenge Coin ${(idx % items.length) + 1}`}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
