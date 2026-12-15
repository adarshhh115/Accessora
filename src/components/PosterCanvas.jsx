import React, { useRef, useState, useEffect } from 'react';

function IconSvg({ iconName, fill, borderWidth, borderColor }) {
  const stroke = borderWidth > 0 ? borderColor : 'none';
  if (iconName === 'star') {
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
        <polygon
          points="50,5 63,36 96,38 70,60 79,93 50,74 21,93 30,60 4,38 37,36"
          fill={fill}
          stroke={stroke}
          strokeWidth={borderWidth}
        />
      </svg>
    );
  }
  if (iconName === 'heart') {
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
        <path
          d="M50 88 C20 68 6 50 6 32 C6 17 18 8 31 8 C40 8 46 13 50 20 C54 13 60 8 69 8 C82 8 94 17 94 32 C94 50 80 68 50 88 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={borderWidth}
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <polygon
        points="6,34 62,34 62,12 96,50 62,88 62,66 6,66"
        fill={fill}
        stroke={stroke}
        strokeWidth={borderWidth}
      />
    </svg>
  );
}

export function PosterCanvas({
  elements,
  background,
  selectedId,
  onSelect,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  onAnnounceMove,
}) {
  const scalerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const dragRef = useRef(null);

  useEffect(() => {
    const el = scalerRef.current;
    if (!el) return undefined;
    const update = () => {
      const w = el.clientWidth || 600;
      setScale(Math.min(1, w / 600));
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const obs = new ResizeObserver(update);
      obs.observe(el);
      return () => obs.disconnect();
    }
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const handlePointerDown = (e, el) => {
    e.stopPropagation();
    onSelect(el.id);
    dragRef.current = {
      id: el.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: el.x,
      origY: el.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const { id, startX, startY, origX, origY } = dragRef.current;
    const dx = Math.round((e.clientX - startX) / scale);
    const dy = Math.round((e.clientY - startY) / scale);
    onUpdateElement(id, {
      x: Math.max(0, Math.min(580, origX + dx)),
      y: Math.max(0, Math.min(780, origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleElementKeyDown = (e, el) => {
    const step = e.shiftKey ? 20 : 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextX = Math.max(0, el.x - step);
      onUpdateElement(el.id, { x: nextX });
      onAnnounceMove?.(`Moved left ${step} pixels`);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextX = Math.min(580, el.x + step);
      onUpdateElement(el.id, { x: nextX });
      onAnnounceMove?.(`Moved right ${step} pixels`);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextY = Math.max(0, el.y - step);
      onUpdateElement(el.id, { y: nextY });
      onAnnounceMove?.(`Moved up ${step} pixels`);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextY = Math.min(780, el.y + step);
      onUpdateElement(el.id, { y: nextY });
      onAnnounceMove?.(`Moved down ${step} pixels`);
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      onDeleteElement(el.id);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      onDuplicateElement(el.id);
    }
  };

  const getAriaLabel = (el) => {
    if (el.type === 'text') {
      return `Text box "${el.text}", position x ${el.x}, y ${el.y}, color ${el.color}`;
    }
    if (el.type === 'icon') {
      return `${el.iconName} icon, position x ${el.x}, y ${el.y}, color ${el.fill}`;
    }
    return `${el.type === 'circle' ? 'Circle' : 'Rectangle'}, position x ${el.x}, y ${el.y}, color ${el.fill}`;
  };

  return (
    <div className="canvas-viewport">
      <div className="canvas-scaler" ref={scalerRef} style={{ height: `${800 * scale}px` }}>
        <div
          className="poster-canvas"
          role="group"
          aria-label={`Poster canvas, 600 by 800, background ${background}, ${elements.length} elements`}
          style={{
            backgroundColor: background,
            transform: `scale(${scale})`,
          }}
          onClick={() => onSelect(null)}
        >
          {elements.map((el) => {
            const isSelected = el.id === selectedId;
            const commonStyle = {
              left: `${el.x}px`,
              top: `${el.y}px`,
              width: `${el.width}px`,
              height: `${el.height}px`,
              opacity: typeof el.opacity === 'number' ? el.opacity : 1,
              transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
            };

            return (
              <div
                key={el.id}
                role="button"
                tabIndex={0}
                aria-label={getAriaLabel(el)}
                aria-pressed={isSelected}
                className={`canvas-element ${isSelected ? 'is-selected' : ''}`}
                style={{
                  ...commonStyle,
                  backgroundColor:
                    el.type === 'rect' || el.type === 'circle'
                      ? el.fill
                      : el.type === 'text' && el.fill !== 'transparent'
                      ? el.fill
                      : 'transparent',
                  borderRadius: el.type === 'circle' ? '50%' : '0',
                  border:
                    el.type !== 'icon' && el.borderWidth > 0
                      ? `${el.borderWidth}px solid ${el.borderColor || '#0B1F44'}`
                      : 'none',
                  color: el.color || '#0B1F44',
                  fontSize: el.type === 'text' ? `${el.fontSize || 28}px` : undefined,
                  fontFamily: el.type === 'text' ? el.fontFamily : undefined,
                  fontWeight: el.bold ? 'bold' : 'normal',
                  fontStyle: el.italic ? 'italic' : 'normal',
                  textAlign: el.align || 'left',
                  padding: el.type === 'text' ? '8px' : 0,
                  lineHeight: 1.25,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
                onPointerDown={(e) => handlePointerDown(e, el)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onKeyDown={(e) => handleElementKeyDown(e, el)}
                onFocus={() => onSelect(el.id)}
              >
                {el.type === 'text' && el.text}
                {el.type === 'icon' && (
                  <IconSvg
                    iconName={el.iconName}
                    fill={el.fill}
                    borderWidth={el.borderWidth}
                    borderColor={el.borderColor}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
