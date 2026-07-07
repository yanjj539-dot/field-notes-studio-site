import { Metric } from "../data";
import { formatMetric } from "../lib/format";

type CountUpProps = {
  metric: Metric;
  className?: string;
};

export function CountUp({ metric, className }: CountUpProps) {
  return (
    <span
      className={className}
      data-count-target={metric.target}
      data-count-suffix={metric.suffix || ""}
      data-count-compact={metric.compact ? "true" : "false"}
      data-count-decimals={metric.decimals || 0}
    >
      {formatMetric(metric.target, metric.suffix, metric.decimals, metric.compact)}
    </span>
  );
}
