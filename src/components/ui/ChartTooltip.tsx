import React from 'react';

interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string | number;
  labelPrefix?: string;
  valueFormatter?: (value: number, name: string) => string;
}

export const ChartTooltip: React.FC<ChartTooltipProps> = ({
  active,
  payload,
  label,
  labelPrefix = '',
  valueFormatter
}) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div
      className="rounded-xl px-3.5 py-2.5 text-xs shadow-2xl border backdrop-blur-md space-y-1.5"
      style={{
        backgroundColor: 'var(--surface-opaque)',
        borderColor: 'var(--border-medium)',
        color: 'var(--text-primary)'
      }}
    >
      {label !== undefined && label !== '' && (
        <div
          className="font-mono font-bold text-[11px] uppercase tracking-wider pb-1 border-b"
          style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          {labelPrefix}
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => {
          const numVal = typeof entry.value === 'number' ? entry.value : Number(entry.value);
          const name = String(entry.name || entry.dataKey || 'Value');
          const displayVal =
            valueFormatter && Number.isFinite(numVal)
              ? valueFormatter(numVal, name)
              : Number.isFinite(numVal)
              ? numVal.toLocaleString('en-IN')
              : String(entry.value ?? '');

          return (
            <div key={`${name}-${idx}`} className="flex items-center justify-between gap-4 font-mono">
              <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color || '#06b6d4' }}
                />
                <span>{name}</span>
              </span>
              <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                {displayVal}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
