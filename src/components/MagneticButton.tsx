import { MouseEvent, ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
  onClick?: () => void;
};

export function MagneticButton({
  children,
  className = "",
  href,
  type = "button",
  disabled,
  onClick,
  ...aria
}: MagneticButtonProps) {
  const innerRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const move = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !innerRef.current || disabled) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    innerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (innerRef.current) {
      innerRef.current.style.transform = "";
    }
  };

  const content = (
    <span className="magnetic-button-inner" ref={innerRef}>
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        className={`button magnetic-button ${className}`}
        href={href}
        onPointerMove={move}
        onPointerLeave={reset}
        {...aria}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={`button magnetic-button ${className}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={reset}
      {...aria}
    >
      {content}
    </button>
  );
}
