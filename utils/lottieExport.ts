export interface DotData {
  x: number;
  y: number;
  size: number;
  color: [number, number, number]; // r, g, b (0-255)
  shape: 'circle' | 'square';
}

export const generateLottieJSON = (
  dots: DotData[], 
  width: number, 
  height: number, 
  fps: number = 30
): string => {
  
  // Construct Lottie JSON structure
  const lottie = {
    v: "5.5.7",
    fr: fps,
    ip: 0,
    op: fps, // 1 second duration for static frame
    w: width,
    h: height,
    nm: "Dot Matrix Export",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4, // Shape Layer
        nm: "Dots",
        sr: 1,
        ks: {
          o: { a: 0, k: 100, ix: 11 },
          r: { a: 0, k: 0, ix: 10 },
          p: { a: 0, k: [width / 2, height / 2, 0], ix: 2 },
          a: { a: 0, k: [width / 2, height / 2, 0], ix: 1 },
          s: { a: 0, k: [100, 100, 100], ix: 6 }
        },
        ao: 0,
        shapes: [] as any[]
      }
    ]
  };

  // Create shapes for each dot
  // To avoid massive JSON, we group them into a single shape layer array
  // Each dot is a Group (gr) containing:
  // 1. Transform (tr) - to position it
  // 2. Shape (el or rc) - Ellipse or Rect
  // 3. Fill (fl) - Color
  
  dots.forEach((dot, index) => {
    // Normalize color 0-1
    const color = [dot.color[0] / 255, dot.color[1] / 255, dot.color[2] / 255, 1];
    
    const shape = dot.shape === 'circle' 
      ? {
          ty: "el", // Ellipse
          d: 1,
          s: { a: 0, k: [dot.size, dot.size] }, // Size [w, h]
          p: { a: 0, k: [0, 0] },
          nm: "Dot Path"
        }
      : {
          ty: "rc", // Rect
          d: 1,
          s: { a: 0, k: [dot.size, dot.size] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 }, // Roundness
          nm: "Dot Path"
        };

    const group = {
      ty: "gr",
      nm: `Dot_${index}`,
      it: [
        shape,
        {
          ty: "fl", // Fill
          c: { a: 0, k: color },
          o: { a: 0, k: 100 },
          r: 1,
          nm: "Fill"
        },
        {
          ty: "tr", // Transform
          p: { a: 0, k: [dot.x, dot.y], ix: 2 },
          a: { a: 0, k: [0, 0], ix: 1 },
          s: { a: 0, k: [100, 100], ix: 3 },
          r: { a: 0, k: 0, ix: 6 },
          o: { a: 0, k: 100, ix: 7 },
          sk: { a: 0, k: 0, ix: 4 },
          sa: { a: 0, k: 0, ix: 5 },
          nm: "Transform"
        }
      ]
    };

    lottie.layers[0].shapes.push(group);
  });

  return JSON.stringify(lottie);
};
