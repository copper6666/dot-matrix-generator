
export const generatePoster = async (sourceCanvas: HTMLCanvasElement): Promise<string> => {
  // Padding matches preview: p-8 = 2rem = 32px
  const padding = 32;
  const footerHeight = 60;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error('Could not create context');

  // Fonts
  const fontMono = '"SF Mono", Menlo, Monaco, Consolas, monospace';

  // Calculate header height based on preview layout:
  // Title at y=30, height 32px, bottom at 62px
  // Gap 8px, subtitle at y=70, height 12px, bottom at 82px
  // Content marginTop 16px, so content starts at 82 + 16 = 98px
  const headerTop = 30;
  const titleHeight = 32;
  const gap = 8;
  const subtitleHeight = 12;
  const contentMarginTop = 16;
  const contentMarginBottom = 16; // Preview has marginBottom: 16px
  const headerHeight = headerTop + titleHeight + gap + subtitleHeight + contentMarginTop; // 30 + 32 + 8 + 12 + 16 = 98

  // Calculate dimensions
  // We create a canvas that wraps the source content with padding
  canvas.width = sourceCanvas.width + padding * 2;
  canvas.height = sourceCanvas.height + headerHeight + contentMarginBottom + footerHeight;

  // Background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // --- Header ---
  
  // Title: DOTMATRIX
  // Using weight 800 to match font-[800] in preview
  ctx.font = `800 32px ${fontMono}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  // Draw DOT (White)
  ctx.fillStyle = '#ffffff';
  ctx.fillText('DOT', padding, headerTop);
  
  // Measure width to correctly position the next part
  const dotWidth = ctx.measureText('DOT').width;

  // Draw MATRIX (rgba(255, 255, 255, 0.5) - 50% opacity white to match preview)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  // 8px spacing between DOT and MATRIX to match preview gap
  ctx.fillText('MATRIX', padding + dotWidth + 8, headerTop);

  // Subtitle (rgba(255, 255, 255, 0.5) - 50% opacity white to match preview)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.font = `12px ${fontMono}`;
  // Subtitle Y position: title bottom (headerTop + titleHeight) + gap
  const subtitleY = headerTop + titleHeight + gap;
  ctx.fillText('VISUAL SYNTHESIS ENGINE', padding, subtitleY);

  // --- Content ---
  
  // Draw the source canvas starting after header (headerTop + titleHeight + gap + subtitleHeight + contentMarginTop)
  const contentY = headerTop + titleHeight + gap + subtitleHeight + contentMarginTop;
  ctx.drawImage(sourceCanvas, padding, contentY);

  // --- Footer ---
  
  // Footer starts after content + marginBottom
  const footerY = headerHeight + sourceCanvas.height + contentMarginBottom;
  
  // Separator line (border-t in preview)
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, footerY);
  ctx.lineTo(canvas.width - padding, footerY);
  ctx.stroke();

  // Footer Text
  // Preview has padding-top: 24px (pt-6), text is centered vertically
  // Text center should be at separator + 24px + textHeight/2 = separator + 24px + 5px = separator + 29px
  ctx.fillStyle = '#444444';
  ctx.font = `10px ${fontMono}`;
  ctx.textBaseline = 'middle';
  const footerTextY = footerY + 24 + 5; // padding-top (24px) + half text height (5px)
  
  // Date
  ctx.textAlign = 'left';
  ctx.fillText(new Date().toLocaleDateString().toUpperCase(), padding, footerTextY);

  // Branding
  ctx.textAlign = 'right';
  ctx.fillText('VIBE CODING BY YUZY', canvas.width - padding, footerTextY);

  // Return data URL
  return canvas.toDataURL('image/png');
};
