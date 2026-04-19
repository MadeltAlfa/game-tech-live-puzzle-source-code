function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function drawLetterTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  letter: string,
  {
    isHovered = false,
    isDragging = false,
  }: { isHovered?: boolean; isDragging?: boolean } = {},
) {
  ctx.save();
  if (isDragging) {
    ctx.shadowColor = 'rgba(0,180,255,0.5)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
  }

  const gradient = ctx.createLinearGradient(x, y, x, y + size);
  if (isDragging) {
    gradient.addColorStop(0, '#2FA4D7');
    gradient.addColorStop(1, '#1a7ba8');
  } else if (isHovered) {
    gradient.addColorStop(0, '#3bbce8');
    gradient.addColorStop(1, '#2FA4D7');
  } else {
    gradient.addColorStop(0, '#1a3a5c');
    gradient.addColorStop(1, '#0d2238');
  }

  ctx.fillStyle = gradient;
  drawRoundRect(ctx, x, y, size, size, 8);
  ctx.fill();
  ctx.setLineDash([]);
  ctx.strokeStyle = isDragging || isHovered ? 'rgba(47,164,215,0.9)' : 'rgba(255,255,255,0.18)';
  ctx.lineWidth = isDragging ? 2 : 1;
  ctx.stroke();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${Math.floor(size * 0.46)}px "JetBrains Mono",monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, x + size / 2, y + size / 2);
  ctx.restore();
}

export function drawTargetSlot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  index: number,
  letter: string | null,
  {
    isHovered = false,
    isCorrect = false,
    isWrong = false,
  }: { isHovered?: boolean; isCorrect?: boolean; isWrong?: boolean } = {},
) {
  ctx.save();
  if (letter) {
    if (isWrong) ctx.fillStyle = 'rgba(239,68,68,0.25)';
    else if (isHovered) ctx.fillStyle = 'rgba(47,164,215,0.3)';
    else if (isCorrect) ctx.fillStyle = 'rgba(34,197,94,0.2)';
    else ctx.fillStyle = 'rgba(255,255,255,0.08)';
  } else {
    ctx.fillStyle = isHovered ? 'rgba(47,164,215,0.15)' : 'rgba(255,255,255,0.04)';
  }

  drawRoundRect(ctx, x, y, size, size, 8);
  ctx.fill();
  ctx.setLineDash(letter ? [] : [5, 5]);
  if (isWrong) ctx.strokeStyle = '#ef4444';
  else if (isCorrect) ctx.strokeStyle = '#22c55e';
  else if (isHovered) ctx.strokeStyle = '#2FA4D7';
  else if (letter) ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  else ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = isWrong || isHovered ? 2 : 1.5;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.font = '9px "JetBrains Mono",monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText((index + 1).toString(), x + size / 2, y + size + 4);
  if (letter) {
    ctx.fillStyle = isWrong ? '#fca5a5' : isCorrect ? '#86efac' : '#fff';
    ctx.font = `bold ${Math.floor(size * 0.46)}px "JetBrains Mono",monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, x + size / 2, y + size / 2);
  }
  ctx.restore();
}

export function captureFrame(video: HTMLVideoElement, width: number, height: number): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height);
}

export function generatePuzzleState(cols: number, rows: number) {
  const tiles = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      tiles.push({ currentX: x, currentY: y, origX: x, origY: y, id: y * cols + x });
    }
  }
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

export function checkWinCondition(tiles: any[]) {
  return tiles.every((tile, index) => tile.id === index);
}

export function renderPuzzleGame(
  ctx: CanvasRenderingContext2D,
  img: ImageBitmap | HTMLCanvasElement,
  tiles: any[],
  cols: number,
  rows: number,
  displayWidth: number,
  displayHeight: number,
  dragInfo: { index: number; x: number; y: number } | null,
  hoverIndex: number | null,
) {
  const displayTileWidth = displayWidth / cols;
  const displayTileHeight = displayHeight / rows;
  const sourceTileWidth = img.width / cols;
  const sourceTileHeight = img.height / rows;

  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, displayWidth, displayHeight);

  const drawTile = (tile: any, dx: number, dy: number, w: number, h: number, drag = false) => {
    ctx.save();
    if (drag) {
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 15;
      ctx.shadowOffsetY = 10;
      ctx.strokeStyle = '#2FA4D7';
      ctx.lineWidth = 2;
    } else {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1;
    }

    ctx.drawImage(
      img,
      tile.origX * sourceTileWidth,
      tile.origY * sourceTileHeight,
      sourceTileWidth,
      sourceTileHeight,
      dx,
      dy,
      w,
      h,
    );
    ctx.strokeRect(dx, dy, w, h);
    ctx.restore();
  };

  tiles.forEach((tile, currentIndex) => {
    const dx = (currentIndex % cols) * displayTileWidth;
    const dy = Math.floor(currentIndex / cols) * displayTileHeight;
    if (dragInfo && dragInfo.index === currentIndex) {
      ctx.fillStyle = '#222';
      ctx.fillRect(dx, dy, displayTileWidth, displayTileHeight);
      ctx.strokeStyle = '#333';
      ctx.strokeRect(dx, dy, displayTileWidth, displayTileHeight);
    } else if (dragInfo && hoverIndex === currentIndex) {
      ctx.save();
      ctx.globalAlpha = 0.5;
      drawTile(tile, dx, dy, displayTileWidth, displayTileHeight);
      ctx.fillStyle = 'rgba(47,164,215,0.2)';
      ctx.strokeStyle = '#2FA4D7';
      ctx.lineWidth = 2;
      ctx.fillRect(dx, dy, displayTileWidth, displayTileHeight);
      ctx.strokeRect(dx, dy, displayTileWidth, displayTileHeight);
      ctx.restore();
    } else {
      drawTile(tile, dx, dy, displayTileWidth, displayTileHeight);
    }
  });

  if (dragInfo) {
    const tile = tiles[dragInfo.index];
    const dragWidth = displayTileWidth * 1.1;
    const dragHeight = displayTileHeight * 1.1;
    drawTile(tile, dragInfo.x - dragWidth / 2, dragInfo.y - dragHeight / 2, dragWidth, dragHeight, true);
  }
}
