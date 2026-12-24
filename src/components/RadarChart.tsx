import { DIMENSIONS, DIMENSION_LABELS } from '@/lib/engine';
import type { DimensionKey } from '@/lib/supabase';

interface Props {
  scores: Record<DimensionKey, number>;
  size?: number;
}

export function RadarChart({ scores, size = 260 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 38;
  const n = DIMENSIONS.length;

  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;

  const point = (i: number, r: number) => ({
    x: cx + Math.cos(angle(i)) * r,
    y: cy + Math.sin(angle(i)) * r,
  });

  const ringRadii = [0.25, 0.5, 0.75, 1];

  const dataPoints = DIMENSIONS.map((d, i) => point(i, radius * Math.max(0.05, scores[d] ?? 0)));
  const dataPath =
    dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';

  return (
    <svg width="100%" viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
      {/* rings */}
      {ringRadii.map((rr) => {
        const pts = DIMENSIONS.map((_, i) => point(i, radius * rr));
        return (
          <polygon
            key={rr}
            points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            fill="none"
            className="ring-track"
            strokeWidth="1"
          />
        );
      })}

      {/* axes */}
      {DIMENSIONS.map((_, i) => {
        const p = point(i, radius);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} className="ring-track" strokeWidth="1" />;
      })}

      {/* data shape */}
      <path d={dataPath} fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="2" />

      {/* data dots */}
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#2dd4bf" />
      ))}

      {/* labels */}
      {DIMENSIONS.map((d, i) => {
        const p = point(i, radius + 22);
        return (
          <text
            key={d}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-[var(--muted)]"
            style={{ fontSize: 10, fontFamily: 'Inter, sans-serif' }}
          >
            {DIMENSION_LABELS[d]}
          </text>
        );
      })}
    </svg>
  );
}
