import React, { useRef, useEffect } from 'react';

export default function CanvasWave({ samples = [], height = 120 }) {
  const ref = useRef();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = height * devicePixelRatio;

    const ctx = canvas.getContext('2d');
    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.clearRect(0, 0, canvas.clientWidth, height);

    if (samples.length === 0) return;

    const min = Math.min(...samples);
    const max = Math.max(...samples);
    const range = max - min || 1;

    ctx.strokeStyle = "#1976d2";
    ctx.lineWidth = 1.5;
    ctx.beginPath();

    samples.forEach((s, i) => {
      const x = (i / samples.length) * canvas.clientWidth;
      const y = height - ((s - min) / range) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();
  }, [samples, height]);

  return (
    <div style={{ width: '100%', height }}>
      <canvas ref={ref} style={{ width: "100%", height }} />
    </div>
  );
}
