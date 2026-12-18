import React, { useEffect, useRef } from 'react';

/**
 * Lightweight animated canvas background simulating Nagpur main-road kerb
 * congestion clearing as 2-wheelers & cars turn into a GaliPark Verified side lane.
 */
export default function HeroParkingBg({ paused = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let animId = null;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = Math.max(320, Math.floor(rect.width));
      canvas.height = Math.max(240, Math.floor(rect.height));
    };
    resize();
    window.addEventListener('resize', resize);

    // Vehicles moving along main road and turning into the side lane
    const vehicles = Array.from({ length: 14 }, (_, i) => ({
      x: (i * 95) % 1100,
      lane: i % 2 === 0 ? 0 : 1,
      speed: i % 3 === 0 ? 1.15 : 0.85,
      turning: i % 4 === 0,
      turnProgress: 0,
      isTwoWheeler: i % 3 !== 0,
    }));

    let tick = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Road geometry
      const mainRoadY = h * 0.62;
      const mainRoadH = h * 0.24;
      const galiX = w * 0.66;
      const galiW = Math.min(130, w * 0.16);

      // Main Road asphalt
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(0, mainRoadY, w, mainRoadH);

      // Side Lane (Gali) going upward from main road
      ctx.fillStyle = 'rgba(30, 41, 59, 0.88)';
      ctx.fillRect(galiX, 0, galiW, mainRoadY + 6);

      // Glowing emerald parking bays inside the Gali
      const bayCount = 5;
      const bayStartY = mainRoadY * 0.18;
      const bayStep = (mainRoadY * 0.68) / bayCount;
      for (let b = 0; b < bayCount; b++) {
        const by = bayStartY + b * bayStep;
        const pulse = 0.35 + 0.2 * Math.sin(tick * 0.04 + b);
        ctx.strokeStyle = `rgba(34, 197, 94, ${pulse + 0.25})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(galiX + 10, by, galiW * 0.34, bayStep * 0.68);
        ctx.fillStyle = `rgba(34, 197, 94, ${pulse * 0.35})`;
        ctx.fillRect(galiX + 10, by, galiW * 0.34, bayStep * 0.68);
      }

      // Animated dashed orange guide line into the Gali
      ctx.save();
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.65)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 8]);
      ctx.lineDashOffset = -tick * 0.8;
      ctx.beginPath();
      ctx.moveTo(w * 0.25, mainRoadY + mainRoadH * 0.32);
      ctx.quadraticCurveTo(galiX + galiW * 0.55, mainRoadY + mainRoadH * 0.32, galiX + galiW * 0.55, mainRoadY * 0.25);
      ctx.stroke();
      ctx.restore();

      // Main road centre dashed divider
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([14, 14]);
      ctx.beginPath();
      ctx.moveTo(0, mainRoadY + mainRoadH * 0.5);
      ctx.lineTo(w, mainRoadY + mainRoadH * 0.5);
      ctx.stroke();
      ctx.restore();

      // Draw vehicles
      vehicles.forEach((v) => {
        if (!paused && !prefersReduced) {
          if (v.turning && v.x > galiX + 15 && v.x < galiX + galiW - 15) {
            v.turnProgress += v.speed * 1.1;
          } else {
            v.x += v.speed;
          }
          if (v.x > w + 40 || v.turnProgress > mainRoadY * 0.85) {
            v.x = -40;
            v.turnProgress = 0;
          }
        }

        const vx = v.x;
        const vy =
          v.turnProgress > 0
            ? mainRoadY + mainRoadH * 0.25 - v.turnProgress
            : mainRoadY + (v.lane === 0 ? mainRoadH * 0.22 : mainRoadH * 0.66);

        const vw = v.isTwoWheeler ? 14 : 24;
        const vh = v.isTwoWheeler ? 7 : 12;

        // Subtle headlight glow
        ctx.fillStyle = v.turnProgress > 0 ? 'rgba(34, 197, 94, 0.28)' : 'rgba(251, 146, 60, 0.22)';
        ctx.beginPath();
        ctx.arc(vx + vw / 2, vy, 14, 0, Math.PI * 2);
        ctx.fill();

        // Vehicle body
        ctx.fillStyle = v.turnProgress > 0 ? '#4ade80' : v.isTwoWheeler ? '#fb923c' : '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(vx - vw / 2, vy - vh / 2, vw, vh, 3);
        ctx.fill();
      });

      tick += 1;
      if (!paused && !prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
    />
  );
}
