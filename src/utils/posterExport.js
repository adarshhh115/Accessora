function drawStar(ctx, cx, cy, outerR, innerR, points = 5) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / points;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < points; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawHeart(ctx, x, y, w, h) {
  ctx.beginPath();
  const topCurveHeight = h * 0.3;
  ctx.moveTo(x + w / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x + w / 2, y, x, y, x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y + (h + topCurveHeight) / 2, x + w / 2, y + (h + topCurveHeight) / 1.4, x + w / 2, y + h);
  ctx.bezierCurveTo(x + w / 2, y + (h + topCurveHeight) / 1.4, x + w, y + (h + topCurveHeight) / 2, x + w, y + topCurveHeight);
  ctx.bezierCurveTo(x + w, y, x + w / 2, y, x + w / 2, y + topCurveHeight);
  ctx.closePath();
}

function drawArrow(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.32);
  ctx.lineTo(x + w * 0.62, y + h * 0.32);
  ctx.lineTo(x + w * 0.62, y + h * 0.1);
  ctx.lineTo(x + w, y + h * 0.5);
  ctx.lineTo(x + w * 0.62, y + h * 0.9);
  ctx.lineTo(x + w * 0.62, y + h * 0.68);
  ctx.lineTo(x, y + h * 0.68);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function renderPosterToCanvas(elements, background = '#FFFFFF', scale = 1) {
  const width = Math.round(600 * scale);
  const height = Math.round(800 * scale);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.scale(scale, scale);
  ctx.fillStyle = background || '#FFFFFF';
  ctx.fillRect(0, 0, 600, 800);

  for (const el of elements) {
    ctx.save();
    ctx.globalAlpha = typeof el.opacity === 'number' ? el.opacity : 1;
    const cx = el.x + el.width / 2;
    const cy = el.y + el.height / 2;
    if (el.rotation) {
      ctx.translate(cx, cy);
      ctx.rotate((el.rotation * Math.PI) / 180);
      ctx.translate(-cx, -cy);
    }

    if (el.type === 'rect') {
      ctx.fillStyle = el.fill || '#1E4FA3';
      ctx.fillRect(el.x, el.y, el.width, el.height);
      if (el.borderWidth > 0) {
        ctx.strokeStyle = el.borderColor || '#0B1F44';
        ctx.lineWidth = el.borderWidth;
        ctx.strokeRect(el.x, el.y, el.width, el.height);
      }
    } else if (el.type === 'circle') {
      ctx.beginPath();
      ctx.ellipse(cx, cy, el.width / 2, el.height / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = el.fill || '#F5B700';
      ctx.fill();
      if (el.borderWidth > 0) {
        ctx.strokeStyle = el.borderColor || '#0B1F44';
        ctx.lineWidth = el.borderWidth;
        ctx.stroke();
      }
    } else if (el.type === 'icon') {
      ctx.fillStyle = el.fill || '#F5B700';
      if (el.iconName === 'star') {
        drawStar(ctx, cx, cy, Math.min(el.width, el.height) / 2, Math.min(el.width, el.height) / 4);
      } else if (el.iconName === 'heart') {
        drawHeart(ctx, el.x, el.y, el.width, el.height);
      } else {
        drawArrow(ctx, el.x, el.y, el.width, el.height);
      }
      ctx.fill();
      if (el.borderWidth > 0) {
        ctx.strokeStyle = el.borderColor || '#0B1F44';
        ctx.lineWidth = el.borderWidth;
        ctx.stroke();
      }
    } else if (el.type === 'text') {
      if (el.fill && el.fill !== 'transparent') {
        ctx.fillStyle = el.fill;
        ctx.fillRect(el.x, el.y, el.width, el.height);
      }
      if (el.borderWidth > 0) {
        ctx.strokeStyle = el.borderColor || '#0B1F44';
        ctx.lineWidth = el.borderWidth;
        ctx.strokeRect(el.x, el.y, el.width, el.height);
      }
      const weight = el.bold ? 'bold' : 'normal';
      const style = el.italic ? 'italic' : 'normal';
      const fontSize = el.fontSize || 28;
      const fontFamily = el.fontFamily || 'Inter, sans-serif';
      ctx.font = `${style} ${weight} ${fontSize}px ${fontFamily}`;
      ctx.fillStyle = el.color || '#0B1F44';
      ctx.textBaseline = 'top';
      ctx.textAlign = el.align || 'left';
      const lines = wrapText(ctx, el.text || '', Math.max(20, el.width - 16));
      const lineHeight = fontSize * 1.25;
      let textX = el.x + 8;
      if (el.align === 'center') textX = el.x + el.width / 2;
      if (el.align === 'right') textX = el.x + el.width - 8;
      lines.forEach((line, idx) => {
        ctx.fillText(line, textX, el.y + 8 + idx * lineHeight);
      });
    }
    ctx.restore();
  }

  return canvas;
}

export function exportPosterPNG(elements, background, filename = 'inclusive-pathways-poster.png') {
  const canvas = renderPosterToCanvas(elements, background, 1);
  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  return url;
}

export function generateThumbnail(elements, background) {
  try {
    const canvas = renderPosterToCanvas(elements, background, 0.25);
    return canvas.toDataURL('image/png');
  } catch {
    return '';
  }
}

export function describePoster(elements, background) {
  if (!elements || elements.length === 0) {
    return `An empty poster with a ${background} background.`;
  }
  const parts = [`A poster with background color ${background} and ${elements.length} element${elements.length === 1 ? '' : 's'}:`];
  elements.forEach((el, idx) => {
    const regionV = el.y < 250 ? 'top' : el.y < 520 ? 'middle' : 'bottom';
    const regionH = el.x < 180 ? 'left' : el.x < 360 ? 'center' : 'right';
    if (el.type === 'text') {
      parts.push(`${idx + 1}. Text "${el.text}" at ${regionV} ${regionH}, color ${el.color}, size ${el.fontSize}px.`);
    } else if (el.type === 'icon') {
      parts.push(`${idx + 1}. ${el.iconName} icon at ${regionV} ${regionH}, color ${el.fill}.`);
    } else {
      parts.push(`${idx + 1}. ${el.type === 'circle' ? 'Circle' : 'Rectangle'} at ${regionV} ${regionH}, color ${el.fill}.`);
    }
  });
  return parts.join(' ');
}
