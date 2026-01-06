import { useEffect, useRef, useState } from "react";

export default function SkillCanvas({ size = 270, value = 0.9, gradientStart, gradientEnd }) {

  const canvasRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let progress = 0;
    const thickness = 22;
    const radius = (size - thickness) / 2;
    const startAngle = -Math.PI / 2;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Background
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(50, 50, 50, 0.2)";
      ctx.lineWidth = thickness;
      ctx.stroke();

      // Progress
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      gradient.addColorStop(0, gradientStart);
      gradient.addColorStop(1, gradientEnd);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, radius, startAngle, startAngle + progress * 2 * Math.PI);
      ctx.strokeStyle = gradient;
      ctx.lineCap = "round";
      ctx.lineWidth = thickness;
      ctx.stroke();
    };

    const animate = () => {
      if (progress < value) {
        progress += 0.01;
        setDisplayValue(Math.round(progress * 100));
        draw();
        requestAnimationFrame(animate);
      } else {
        progress = value;
        setDisplayValue(Math.round(value * 100));
        draw();
      }
    };

    // Intersection Observer: start animation when visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(canvas);
  }, [size, value, gradientStart, gradientEnd]);

  return (
    <>
      <canvas ref={canvasRef} width={size} height={size} />
      <strong>
        {displayValue}%
      </strong>
    </>
  );
}