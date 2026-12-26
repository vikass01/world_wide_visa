import { useEffect, useRef } from "react";
export default function CanvasBackdrop() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    function draw(t = 0) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#2161e744";
      ctx.setLineDash([5, 7]);
      ctx.lineDashOffset = -t / 65;
      ctx.beginPath();
      ctx.moveTo(-10, h * 0.75);
      ctx.bezierCurveTo(
        w * 0.28,
        h * 1.35,
        w * 0.4,
        -h * 0.15,
        w * 0.74,
        h * 0.16,
      );
      ctx.stroke();
      for (let i = 0; i < 45; i++) {
        ctx.fillStyle = i % 4 ? "#367fed44" : "#ffba15aa";
        ctx.beginPath();
        ctx.arc(
          ((i * 0.618) % 1) * w,
          (i * 87 + t * 0.014) % h,
          1 + (i % 3),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      if (!media.matches) frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      draw();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) restart();
      else cancelAnimationFrame(frame);
    });
    observer.observe(canvas);
    media.addEventListener("change", restart);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", restart);
    };
  }, []);
  return <canvas aria-hidden="true" ref={ref} />;
}
