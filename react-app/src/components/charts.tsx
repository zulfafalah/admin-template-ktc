import { useRef, useState } from 'react';

interface TrendChartProps {
  current: number[];
  previous: number[];
  labels?: string[];
  width?: number;
  height?: number;
}

function pathFor(values: number[], plotW: number, plotH: number, max: number, padLeft: number, padTop: number) {
  const step = values.length > 1 ? plotW / (values.length - 1) : 0;
  const pts = values.map((v, i) => {
    const x = padLeft + i * step;
    const y = padTop + plotH - (v / max) * plotH;
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${padTop + plotH} L${pts[0][0].toFixed(1)},${padTop + plotH} Z`;
  return { line, area, pts };
}

function niceMax(v: number) {
  if (v <= 0) return 5;
  const step = Math.pow(10, Math.floor(Math.log10(v)));
  const candidates = [1, 2, 2.5, 5, 10].map(m => m * step);
  return candidates.find(c => c >= v) ?? candidates[candidates.length - 1] * (Math.ceil(v / (candidates[candidates.length - 1])));
}

export function TrendChart({ current, previous, labels = [], width = 640, height = 220 }: TrendChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const padLeft = 34;
  const padRight = 16;
  const padTop = 10;
  const padBottom = 24;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const rawMax = Math.max(...current, ...previous);
  const max = niceMax(rawMax * 1.08);
  const cur = pathFor(current, plotW, plotH, max, padLeft, padTop);
  const prev = pathFor(previous, plotW, plotH, max, padLeft, padTop);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => ({
    y: padTop + plotH - f * plotH,
    value: max * f,
  }));

  const tickCount = Math.min(5, labels.length);
  const xTickIndices = labels.length
    ? Array.from(new Set(Array.from({ length: tickCount }, (_, i) => Math.round((i * (labels.length - 1)) / (tickCount - 1 || 1)))))
    : [];
  const xTicks = xTickIndices.map(i => ({ label: labels[i], i, x: cur.pts[i][0] }));

  function handleMove(e: React.MouseEvent<SVGSVGElement>) {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const fracX = (e.clientX - rect.left) / rect.width;
    const xVb = fracX * width;
    const step = plotW / (current.length - 1);
    const idx = Math.round((xVb - padLeft) / step);
    setHover(Math.min(current.length - 1, Math.max(0, idx)));
  }

  const hoverPt = hover !== null ? cur.pts[hover] : null;
  const tooltipLeft = hoverPt ? hoverPt[0] > width * 0.65 : false;

  return (
    <div style={{ position: 'relative' }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        role="img"
        aria-label="Tren penjualan 30 hari"
        onMouseMove={handleMove}
        onMouseLeave={() => setHover(null)}
        style={{ display: 'block', cursor: 'crosshair' }}
      >
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {yTicks.map(t => (
          <g key={t.y}>
            <line x1={padLeft} x2={width - padRight} y1={t.y} y2={t.y} stroke="var(--divider)" strokeWidth={1} />
            <text x={padLeft - 8} y={t.y + 3} textAnchor="end" fontSize={10} fill="var(--muted)" fontFamily="'JetBrains Mono',monospace">
              {t.value >= 1 ? `${Math.round(t.value)}jt` : '0jt'}
            </text>
          </g>
        ))}

        {xTicks.map(t => (
          <text key={t.i} x={t.x} y={height - 6} textAnchor="middle" fontSize={10} fill="var(--muted)">{t.label}</text>
        ))}

        <path d={prev.line} fill="none" stroke="var(--faint)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 4" />
        <path d={cur.area} fill="url(#trendFill)" />
        <path d={cur.line} fill="none" stroke="var(--accent)" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={cur.pts[cur.pts.length - 1][0]} cy={cur.pts[cur.pts.length - 1][1]} r={4} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />

        {hoverPt && (
          <>
            <line x1={hoverPt[0]} x2={hoverPt[0]} y1={padTop} y2={padTop + plotH} stroke="var(--accent)" strokeWidth={1} strokeDasharray="3 3" opacity={0.6} />
            <circle cx={hoverPt[0]} cy={hoverPt[1]} r={4.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
          </>
        )}
      </svg>

      {hoverPt && hover !== null && (
        <div
          style={{
            position: 'absolute',
            top: Math.max(0, hoverPt[1] / height * 100 - 14) + '%',
            left: tooltipLeft ? undefined : `${(hoverPt[0] / width) * 100}%`,
            right: tooltipLeft ? `${100 - (hoverPt[0] / width) * 100}%` : undefined,
            transform: tooltipLeft ? 'translate(8px, -50%)' : 'translate(8px, -50%)',
            background: 'var(--ink)',
            color: '#fff',
            borderRadius: 8,
            padding: '6px 10px',
            fontSize: 11,
            lineHeight: 1.4,
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {labels[hover] && <div style={{ fontWeight: 700 }}>{labels[hover]} 2026</div>}
          <div style={{ fontFamily: "'JetBrains Mono',monospace" }}>Rp {current[hover].toFixed(1)} jt</div>
        </div>
      )}
    </div>
  );
}

interface DonutSlice {
  label: string;
  count: number;
  color: string;
}

export function DonutChart({ data, size = 120, thickness = 16 }: { data: DonutSlice[]; size?: number; thickness?: number }) {
  const total = data.reduce((s, d) => s + d.count, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label="Distribusi status pesanan">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--divider)" strokeWidth={thickness} />
      {data.map(d => {
        const frac = d.count / total;
        const dash = frac * c;
        const el = (
          <circle
            key={d.label}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={thickness}
            strokeDasharray={`${dash} ${c - dash}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return el;
      })}
      <text x="50%" y="42%" textAnchor="middle" fontSize={8.5} fill="var(--muted)" fontWeight={600}>
        Total
      </text>
      <text x="50%" y="57%" textAnchor="middle" fontSize={16} fontWeight={800} fill="var(--ink)" fontFamily="'JetBrains Mono',monospace">
        {total.toLocaleString('id-ID')}
      </text>
    </svg>
  );
}

interface BarDatum {
  label: string;
  value: number;
  display: string;
  color: string;
}

export function BarChart({ data, width = 560, height = 220 }: { data: BarDatum[]; width?: number; height?: number }) {
  const max = Math.max(...data.map(d => d.value)) * 1.2;
  const gap = width / data.length;
  const barW = Math.min(56, gap * 0.5);
  const plotH = height - 44;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img" aria-label="Revenue per kategori">
      {[0.25, 0.5, 0.75].map(f => (
        <line key={f} x1={0} x2={width} y1={height - 24 - f * plotH} y2={height - 24 - f * plotH} stroke="var(--divider)" strokeWidth={1} />
      ))}
      {data.map((d, i) => {
        const barH = (d.value / max) * plotH;
        const x = i * gap + (gap - barW) / 2;
        const y = height - 24 - barH;
        return (
          <g key={d.label}>
            <text x={x + barW / 2} y={y - 8} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)" fontFamily="'JetBrains Mono',monospace">{d.display}</text>
            <rect x={x} y={y} width={barW} height={barH} rx={4} fill={d.color} />
            <text x={x + barW / 2} y={height - 8} textAnchor="middle" fontSize={11} fill="var(--muted)" fontWeight={600}>{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
