type AnimatedTextProps = {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lines: string[];
  ariaLabel?: string;
  hero?: boolean;
};

export function AnimatedText({
  as: Tag = "h2",
  className = "",
  lines,
  ariaLabel,
  hero = false,
}: AnimatedTextProps) {
  return (
    <Tag className={className} aria-label={ariaLabel || lines.join(" ")} data-animated-text>
      {lines.map((line) => (
        <span key={line} className="animated-line-clip">
          <span data-animated-line data-hero-line={hero ? "true" : undefined}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
