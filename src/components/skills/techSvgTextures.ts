import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as THREE from 'three';
import type { SkillLogoKey } from '../../config/skillsConfig';
import { TechLogo } from './TechLogos';

const textureCache = new Map<string, THREE.CanvasTexture>();

function buildMedallionCanvas(
  svgMarkup: string,
  isDark: boolean,
  onReady: (canvas: HTMLCanvasElement) => void
): HTMLCanvasElement {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const drawBase = () => {
    ctx.clearRect(0, 0, size, size);

    // Subtle luxury medallion disc background
    const grad = ctx.createRadialGradient(
      size * 0.36,
      size * 0.3,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );

    if (isDark) {
      grad.addColorStop(0, '#20382d');
      grad.addColorStop(0.68, '#14231d');
      grad.addColorStop(1, '#111713');
    } else {
      grad.addColorStop(0, '#fbf7f0');
      grad.addColorStop(0.72, '#f1e8db');
      grad.addColorStop(1, '#e6dccb');
    }

    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.48, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Inner antique-gold hairline ring
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.445, 0, Math.PI * 2);
    ctx.strokeStyle = isDark ? 'rgba(201, 166, 107, 0.55)' : 'rgba(201, 166, 107, 0.65)';
    ctx.lineWidth = 4;
    ctx.stroke();
  };

  drawBase();

  const img = new Image();
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  img.onload = () => {
    drawBase();
    const pad = size * 0.21;
    const iconSize = size - pad * 2;
    ctx.drawImage(img, pad, pad, iconSize, iconSize);
    URL.revokeObjectURL(url);
    onReady(canvas);
  };

  img.onerror = () => {
    URL.revokeObjectURL(url);
  };

  img.src = url;
  return canvas;
}

export function getTechLogoTexture(logo: SkillLogoKey, isDark: boolean): THREE.CanvasTexture {
  const key = `${logo}:${isDark ? 'dark' : 'light'}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const svgMarkup = renderToStaticMarkup(createElement(TechLogo, { logo, size: 256 }));
  // Ensure xmlns is present for Blob SVG rendering in all browsers
  const normalizedSvg = svgMarkup.includes('xmlns=')
    ? svgMarkup
    : svgMarkup.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');

  const texture = new THREE.CanvasTexture(
    buildMedallionCanvas(normalizedSvg, isDark, () => {
      texture.needsUpdate = true;
    })
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  textureCache.set(key, texture);

  return texture;
}
