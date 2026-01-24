export interface EffectConfig {
  gridSize: number;
  dotScale: number;
  minDotSize: number;
  shape: 'circle' | 'square';
  colorMode: 'mono' | 'original';
  dotColor: string;
  backgroundColor: string;
  transparentBackground: boolean;
  invert: boolean;
  threshold: number; // Minimum brightness to show a dot
  brightness: number; // -100 to 100
  contrast: number;   // -100 to 100
  gamma: number;      // 0.1 to 3.0
  smoothing: number;  // 0 to 20 (blur radius)
}

export interface Preset {
  name: string;
  config: EffectConfig;
}

export interface MediaState {
  url: string | null;
  type: 'image' | 'video' | null;
  aspectRatio: number;
}

export interface VisualizerHandle {
  startRecording: () => void;
  stopRecording: () => void;
  isRecording: boolean;
}