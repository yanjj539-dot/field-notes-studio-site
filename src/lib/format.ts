export function formatMetric(value: number, suffix = "", decimals = 0, compact = false) {
  if (compact) {
    if (value >= 1_000_000) {
      return `${trimDecimal(value / 1_000_000, decimals || 1)}M${suffix}`;
    }

    if (value >= 1_000) {
      return `${trimDecimal(value / 1_000, decimals || 0)}K${suffix}`;
    }
  }

  return `${value.toLocaleString("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  })}${suffix}`;
}

function trimDecimal(value: number, decimals: number) {
  return value.toFixed(decimals).replace(/\.0+$/, "");
}
