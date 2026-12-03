import { useEffect, useRef } from "react";

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: "olive" | "bronze";
  phase: number;
}

const AmbientCanvas2D = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId: number | null = null;
    let time = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();

    const nodeCount = Math.min(44, Math.max(24, Math.floor((width * height) / 32000)));
    const nodes: ParticleNode[] = Array.from({ length: nodeCount }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: 2 + Math.random() * 2.2,
      tone: index % 3 === 0 ? "bronze" : "olive",
      phase: Math.random() * Math.PI * 2,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.0045;

      // Prominent 2D organic orbital rings drifting in background
      ctx.save();
      ctx.strokeStyle = "rgba(154, 168, 114, 0.34)";
      ctx.lineWidth = 1.25;
      const centerX = width * 0.78 + Math.cos(time * 0.6) * 20;
      const centerY = height * 0.28 + Math.sin(time * 0.5) * 16;
      ctx.beginPath();
      ctx.arc(centerX, centerY, Math.min(width, height) * 0.25, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(212, 163, 115, 0.36)";
      ctx.setLineDash([5, 10]);
      ctx.beginPath();
      ctx.arc(
        width * 0.18 + Math.sin(time * 0.4) * 16,
        height * 0.72 + Math.cos(time * 0.45) * 16,
        Math.min(width, height) * 0.19,
        time * 0.2,
        time * 0.2 + Math.PI * 1.6
      );
      ctx.stroke();
      ctx.restore();

      const maxDist = 155;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (!prefersReducedMotion) {
          node.x += node.vx + Math.sin(time + node.phase) * 0.08;
          node.y += node.vy + Math.cos(time + node.phase) * 0.08;

          if (pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 190 * 190 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / 190) * 0.016;
              node.x += dx * pull;
              node.y += dy * pull;
            }
          }

          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }

        // Node-to-node hairline connections
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.38;
            ctx.strokeStyle =
              node.tone === "bronze" && other.tone === "bronze"
                ? `rgba(181, 130, 80, ${alpha})`
                : `rgba(128, 144, 88, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Cursor-to-node filament
        if (pointer.active) {
          const pdx = pointer.x - node.x;
          const pdy = pointer.y - node.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < 185) {
            const alpha = (1 - pDist / 185) * 0.48;
            ctx.strokeStyle =
              node.tone === "bronze"
                ? `rgba(181, 130, 80, ${alpha})`
                : `rgba(128, 144, 88, ${alpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Node dot
        const pulse = 0.76 + Math.sin(time * 2 + node.phase) * 0.24;
        ctx.fillStyle =
          node.tone === "bronze"
            ? `rgba(191, 138, 86, ${0.58 * pulse})`
            : `rgba(128, 144, 88, ${0.55 * pulse})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderLoop = () => {
      if (!document.hidden) {
        drawFrame();
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", updateSize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      renderLoop();
    }

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
};

export default AmbientCanvas2D;
