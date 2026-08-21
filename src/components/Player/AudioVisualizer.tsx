import React, { useEffect, useRef } from 'react';
import { VisualizerMode } from '../../types';
import { AudioEngine } from '../../services/audioEngine';

interface AudioVisualizerProps {
  mode: VisualizerMode;
  isPlaying: boolean;
  className?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ mode, isPlaying, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const engine = AudioEngine.getInstance();

    const render = () => {
      const { freqData, timeData } = engine.getVisualizerData();
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      if (mode === 'bars') {
        const barCount = 32;
        const barWidth = (width / barCount) - 3;
        const step = Math.floor(freqData.length / barCount);

        for (let i = 0; i < barCount; i++) {
          const rawValue = isPlaying ? freqData[i * step] : 8 + Math.sin(Date.now() / 300 + i) * 4;
          const percent = rawValue / 255;
          const barHeight = Math.max(4, percent * height * 0.9);
          const x = i * (barWidth + 3);
          const y = height - barHeight;

          // Gradient color from cyan to fuchsia/purple
          const grad = ctx.createLinearGradient(0, height, 0, 0);
          grad.addColorStop(0, '#06b6d4'); // cyan-500
          grad.addColorStop(0.5, '#8b5cf6'); // purple-500
          grad.addColorStop(1, '#ec4899'); // pink-500

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, [3, 3, 0, 0]);
          ctx.fill();
        }
      } else if (mode === 'wave') {
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#a855f7';
        ctx.beginPath();

        const sliceWidth = width / timeData.length;
        let x = 0;

        for (let i = 0; i < timeData.length; i++) {
          const v = isPlaying ? timeData[i] / 128.0 : 1 + Math.sin(Date.now() / 200 + i * 0.1) * 0.05;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();
      } else if (mode === 'radial') {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(centerX, centerY) * 0.45;
        const barCount = 48;
        const step = Math.floor(freqData.length / barCount);

        for (let i = 0; i < barCount; i++) {
          const angle = (i / barCount) * Math.PI * 2;
          const rawValue = isPlaying ? freqData[i * step] : 10 + Math.sin(Date.now() / 250 + i) * 6;
          const barLen = (rawValue / 255) * (Math.min(centerX, centerY) * 0.45);

          const x1 = centerX + Math.cos(angle) * radius;
          const y1 = centerY + Math.sin(angle) * radius;
          const x2 = centerX + Math.cos(angle) * (radius + barLen);
          const y2 = centerY + Math.sin(angle) * (radius + barLen);

          ctx.strokeStyle = `hsl(${(i / barCount) * 280 + 160}, 90%, 65%)`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      } else if (mode === 'neon') {
        // Neon frequency glow line
        ctx.lineWidth = 3;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#06b6d4';
        ctx.strokeStyle = '#22d3ee';
        ctx.beginPath();

        const step = Math.floor(freqData.length / 40);
        const sliceWidth = width / 40;

        for (let i = 0; i < 40; i++) {
          const raw = isPlaying ? freqData[i * step] : 12;
          const y = height - (raw / 255) * height * 0.85;
          const x = i * sliceWidth;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mode, isPlaying]);

  return (
    <canvas
      id="audio-visualizer-canvas"
      ref={canvasRef}
      width={360}
      height={80}
      className={`w-full h-full ${className}`}
    />
  );
};
