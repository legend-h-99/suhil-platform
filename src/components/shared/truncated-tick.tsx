"use client";

/**
 * TruncatedTick — Custom Y-axis tick for Recharts.
 * Truncates long Arabic labels (e.g. department / standard names)
 * to keep horizontal bar-chart Y-axis readable.
 */

const MAX_LABEL_CHARS = 16;

export function TruncatedTick({
  x,
  y,
  payload,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
any) {
  const fullName: string = payload?.value ?? "";
  const display =
    fullName.length > MAX_LABEL_CHARS
      ? fullName.slice(0, MAX_LABEL_CHARS) + "…"
      : fullName;

  return (
    <text
      x={x}
      y={y}
      dy={4}
      textAnchor="end"
      fill="#555"
      fontSize={11}
      fontWeight={400}
    >
      {display}
    </text>
  );
}
