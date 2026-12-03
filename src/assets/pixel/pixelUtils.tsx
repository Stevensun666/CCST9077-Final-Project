import React from 'react';

export interface PixelSpriteBaseProps {
  flip?: boolean;
  className?: string;
}

/**
 * Renders an array of equal-width ASCII pixel rows into merged horizontal
 * `<rect>` primitives so the SVG stays lightweight and crisp at any scale.
 */
export function renderPixelRows(
  rows: readonly string[],
  palette: Readonly<Record<string, string>>,
  offsetX = 0,
  offsetY = 0,
): React.ReactElement[] {
  const rects: React.ReactElement[] = [];

  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') {
        x++;
        continue;
      }
      const color = palette[ch];
      let run = 1;
      while (x + run < row.length && row[x + run] === ch) {
        run++;
      }
      if (color) {
        rects.push(
          <rect
            key={`${y}-${x}-${ch}`}
            x={offsetX + x}
            y={offsetY + y}
            width={run}
            height={1}
            fill={color}
          />,
        );
      }
      x += run;
    }
  }

  return rects;
}

/**
 * Wraps pixel-grid content in a crispEdges SVG with optional horizontal flip
 * and accessible title/role.
 */
export function PixelSvg({
  width,
  height,
  flip = false,
  className,
  label,
  children,
}: {
  width: number;
  height: number;
  flip?: boolean;
  className?: string;
  label?: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {children}
    </svg>
  );
}
