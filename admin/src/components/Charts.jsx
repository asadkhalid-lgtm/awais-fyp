// Lightweight, dependency-free charts (SVG / CSS) in the NCBA logo palette.
export const COLORS = { green: '#1F7A4D', purple: '#6F2870', gold: '#D4A66A', dark: '#4A1A4D', lilac: '#C79CC9', red: '#C0392B', gray: '#E5E7EB' };
export const PALETTE = [COLORS.purple, COLORS.gold, COLORS.green, COLORS.dark, '#B07A2E', '#2E9461', COLORS.lilac, '#4A1A4D'];

export function StatCard({ label, value, sub, color = COLORS.purple }) {
  const alert = color === COLORS.red;
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 min-w-0">
      <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
        {color && <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />}
        <span className="truncate">{label}</span>
      </div>
      <div className={`text-2xl font-semibold mt-2 tabular-nums break-words ${alert ? 'text-red-600' : 'text-gray-900'}`}>{value}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </div>
  );
}
/** items: [label, value, sub?, color?] */
export const StatGrid = ({ items }) => (
  <div className={`grid grid-cols-2 gap-3 sm:gap-4 mb-6 ${items.length % 4 !== 0 && items.length % 3 === 0 ? 'lg:grid-cols-3' : 'xl:grid-cols-4'}`}>
    {items.map(([label, value, sub, color]) => <StatCard key={label} label={label} value={value} sub={sub} color={color} />)}
  </div>
);
export const Panel = ({ title, children, className = '' }) => (
  <div className={`bg-white rounded-lg border border-gray-200 min-w-0 ${className}`}>
    <h3 className="px-5 py-3.5 border-b border-gray-100 text-sm font-semibold text-gray-900">{title}</h3>
    <div className="p-5">{children}</div>
  </div>
);
export const Empty = () => <p className="text-gray-400 text-sm py-6 text-center">No data yet</p>;

/** data: [{ label, value, color?, text? }] */
export function HBar({ data, max, unit = '' }) {
  if (!data.length) return <Empty />;
  const top = max ?? Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-3">
      {data.map((d, i) => (
        <div key={d.label}>
          <div className="flex justify-between text-xs text-gray-600 mb-1 gap-2"><span className="truncate">{d.label}</span><b>{d.text ?? `${d.value}${unit}`}</b></div>
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ width: `${Math.max((d.value / top) * 100, d.value ? 3 : 0)}%`, background: d.color || PALETTE[i % PALETTE.length] }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function VBar({ data, max, unit = '', height = 150, color = COLORS.purple }) {
  if (!data.length) return <Empty />;
  const top = max ?? Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end gap-2 overflow-x-auto pb-1" style={{ height: height + 44 }}>
      {data.map((d, i) => (
        <div key={d.label} className="flex-1 min-w-[34px] flex flex-col items-center justify-end h-full">
          <span className="text-[11px] font-semibold text-gray-700 mb-1">{d.value}{unit}</span>
          <div className="w-full max-w-[44px] rounded-t-md transition-all" style={{ height: `${(d.value / top) * height}px`, minHeight: d.value ? 4 : 1, background: d.color || color }} />
          <span className="text-[11px] text-gray-500 mt-1 truncate w-full text-center" title={d.label}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

/** data: [{ label, value, color? }] */
export function Donut({ data, center, format = (n) => n }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const R = 40, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="flex flex-wrap items-center gap-5 justify-center">
      <svg viewBox="0 0 100 100" className="w-36 h-36 -rotate-90 shrink-0">
        <circle cx="50" cy="50" r={R} fill="none" stroke={COLORS.gray} strokeWidth="14" />
        {total > 0 && data.map((d, i) => {
          const len = (d.value / total) * C; const el = (
            <circle key={d.label} cx="50" cy="50" r={R} fill="none" stroke={d.color || PALETTE[i % PALETTE.length]} strokeWidth="14"
              strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} />); acc += len; return el; })}
        <text x="50" y="50" transform="rotate(90 50 50)" textAnchor="middle" dominantBaseline="central" className="fill-gray-800" style={{ fontSize: 14, fontWeight: 800 }}>{center ?? format(total)}</text>
      </svg>
      <ul className="text-sm space-y-2">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: d.color || PALETTE[i % PALETTE.length] }} />
            <span className="text-gray-600">{d.label}</span><b className="ml-auto pl-3">{format(d.value)}</b></li>))}
      </ul>
    </div>
  );
}
