import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import rough from 'roughjs';

const generator = rough.generator();

function RoughPaths({ drawable }) {
  const paths = useMemo(() => generator.toPaths(drawable), [drawable]);
  return paths.map((p, i) => (
    <path
      key={i}
      d={p.d}
      stroke={p.stroke}
      strokeWidth={p.strokeWidth}
      fill={p.fill || 'none'}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));
}

function useSize() {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const update = () =>
      setSize({ width: el.offsetWidth, height: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, size];
}

export function RoughBox({
  children,
  as: Tag = 'div',
  fill = 'none',
  fillStyle = 'hachure',
  stroke = '#1f2933',
  strokeWidth = 1.6,
  roughness = 1.8,
  seed = 1,
  className = '',
  ...rest
}) {
  const [ref, { width, height }] = useSize();

  const drawable = useMemo(() => {
    if (width <= 0 || height <= 0) return null;
    const pad = strokeWidth + 1;
    return generator.rectangle(pad, pad, width - pad * 2, height - pad * 2, {
      roughness,
      stroke,
      strokeWidth,
      fill: fill === 'none' ? undefined : fill,
      fillStyle,
      fillWeight: 1.2,
      hachureGap: 6,
      seed,
    });
  }, [width, height, fill, fillStyle, stroke, strokeWidth, roughness, seed]);

  return (
    <Tag ref={ref} className={`rough-box ${className}`} {...rest}>
      {drawable && (
        <svg
          className="rough-box__svg"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
        >
          <RoughPaths drawable={drawable} />
        </svg>
      )}
      <div className="rough-box__inner">{children}</div>
    </Tag>
  );
}

export function RoughUnderline({ width = 180, stroke = '#e8590c', seed = 7 }) {
  const h = 14;
  const drawable = useMemo(
    () =>
      generator.path(`M2 ${h - 4} Q ${width / 2} ${h + 2} ${width - 2} 4`, {
        roughness: 2.4,
        stroke,
        strokeWidth: 3,
        bowing: 3,
        seed,
      }),
    [width, stroke, seed]
  );

  return (
    <svg className="rough-underline" width={width} height={h} viewBox={`0 0 ${width} ${h}`}>
      <RoughPaths drawable={drawable} />
    </svg>
  );
}

export function RoughBullet({ seed = 1, color = '#e8590c' }) {
  const drawable = useMemo(
    () =>
      generator.circle(8, 8, 10, {
        roughness: 2,
        stroke: color,
        fill: color,
        fillStyle: 'solid',
        seed,
      }),
    [seed, color]
  );

  return (
    <span className="book-bullet">
      <svg width="16" height="16" viewBox="0 0 16 16">
        <RoughPaths drawable={drawable} />
      </svg>
    </span>
  );
}

export function RoughButton({
  children,
  fill = 'transparent',
  fillStyle = 'zigzag',
  stroke = '#1f2933',
  seed = 3,
  className = '',
  ...rest
}) {
  const [ref, { width, height }] = useSize();

  const drawable = useMemo(() => {
    if (width <= 0 || height <= 0) return null;
    return generator.rectangle(2, 2, width - 4, height - 4, {
      roughness: 1.6,
      stroke,
      strokeWidth: 1.6,
      fill: fill === 'transparent' ? undefined : fill,
      fillStyle,
      fillWeight: 1.5,
      hachureGap: 5,
      seed,
    });
  }, [width, height, fill, fillStyle, stroke, seed]);

  return (
    <button ref={ref} className={`rough-button ${className}`} {...rest}>
      {drawable && (
        <svg
          className="rough-box__svg"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
        >
          <RoughPaths drawable={drawable} />
        </svg>
      )}
      <span className="rough-button__label">{children}</span>
    </button>
  );
}
