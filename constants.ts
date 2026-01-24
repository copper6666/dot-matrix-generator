import { EffectConfig, Preset } from './types';

export const DEFAULT_CONFIG: EffectConfig = {
  gridSize: 12,
  dotScale: 1.0,
  minDotSize: 0.1,
  shape: 'circle',
  colorMode: 'mono',
  dotColor: '#ffffff',
  backgroundColor: '#050505',
  transparentBackground: false,
  invert: false,
  threshold: 0,
  brightness: 0,
  contrast: 0,
  gamma: 1,
  smoothing: 0,
};

export const PRESETS: Preset[] = [
  {
    name: "Classic Halftone",
    config: {
      ...DEFAULT_CONFIG,
      gridSize: 8,
      dotScale: 1.2,
      shape: 'circle',
      colorMode: 'mono',
      dotColor: '#ffffff',
      backgroundColor: '#000000',
      contrast: 20,
    }
  },
  {
    name: "Retro RGB",
    config: {
      ...DEFAULT_CONFIG,
      gridSize: 15,
      dotScale: 0.9,
      shape: 'square',
      colorMode: 'original',
      backgroundColor: '#111111',
      gamma: 1.2,
      smoothing: 2,
    }
  },
  {
    name: "Newspaper Print",
    config: {
      ...DEFAULT_CONFIG,
      gridSize: 6,
      dotScale: 1.5,
      colorMode: 'mono',
      dotColor: '#000000',
      backgroundColor: '#f0f0f0',
      invert: true,
      contrast: 40,
      brightness: 10,
    }
  },
  {
    name: "Matrix Code",
    config: {
      ...DEFAULT_CONFIG,
      gridSize: 14,
      dotScale: 0.8,
      shape: 'square',
      colorMode: 'mono',
      dotColor: '#00ff00',
      backgroundColor: '#001100',
      contrast: 50,
      brightness: -20,
    }
  }
];