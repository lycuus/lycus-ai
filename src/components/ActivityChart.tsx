"use client";

import type { SearchLogEntry } from "@/types/lycus";

interface ActivityChartProps {
  logs: SearchLogEntry[];
}

export function ActivityChart({ logs }: ActivityChartProps) {
  const series = [...logs].reverse().slice(-12);

  if (series.length === 0) {
    return (
      <div className="mt-3 rounded-lg border border-rule bg-panel-solid px-3 py-4 text-center">
        <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
          Belum ada data waktu respons. Jalankan pencarian pertama untuk merekam grafik.
        </p>
      </div>
    );
  }

  const width = 220;
  const height = 74;
  const padX = 10;
  const padY = 12;
  const values = series.map((item) => item.latencyMs);
  const maxVal = Math.max(...values, 10);
  const minVal = Math.min(...values, 0);
  const range = Math.max(maxVal - minVal, 10);

  const points = series.map((entry, idx) => {
    const x =
      series.length === 1
        ? width / 2
        : padX + (idx / (series.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((entry.latencyMs - minVal) / range) * (height - padY * 2);
    return { x, y, entry };
  });

  const linePoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath =
    points.length > 1
      ? `M ${points[0].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${points
          .map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(" L ")} L ${points[points.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`
      : "";

  const latest = series[series.length - 1];

  return (
    <div className="mt-3">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-ink-muted">
        <span>{minVal} ms</span>
        <span>{maxVal} ms</span>
      </div>
      <div className="rounded-lg border border-rule bg-panel-solid p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Grafik waktu respons dari ${series.length} pencarian terakhir. Pencarian terbaru ${latest.latencyMs} milidetik.`}
          className="h-18 w-full overflow-visible"
        >
          <defs>
            <linearGradient id="lycusLatencyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1={padX}
            y1={height - padY}
            x2={width - padX}
            y2={height - padY}
            stroke="#134e2a"
            strokeWidth="1"
          />
          <line
            x1={padX}
            y1={height / 2}
            x2={width - padX}
            y2={height / 2}
            stroke="#134e2a"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {areaPath && <path d={areaPath} fill="url(#lycusLatencyFill)" />}
          {points.length > 1 && (
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinejoin="miter"
              points={linePoints}
            />
          )}
          {points.map((point) => (
            <circle
              key={point.entry.id}
              cx={point.x}
              cy={point.y}
              r={point.entry.id === latest.id ? 3.5 : 2.2}
              fill={point.entry.status === "NO_MATCH" ? "#fcd34d" : "#00ff88"}
            >
              <title>{`${point.entry.query}: ${point.entry.latencyMs} ms (${point.entry.hitCount} hasil)`}</title>
            </circle>
          ))}
        </svg>
      </div>
      <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
        Terakhir: <span className="text-emerald-soft">{latest.latencyMs} ms</span> ({latest.hitCount} hasil)
      </p>
    </div>
  );
}
