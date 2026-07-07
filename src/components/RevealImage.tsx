import { ImageAsset } from "../data";

type RevealImageProps = {
  image: ImageAsset;
  className?: string;
  caption?: string;
  loading?: "eager" | "lazy";
  width?: number;
  height?: number;
  parallaxDepth?: number;
  onOpen?: () => void;
};

export function RevealImage({
  image,
  className = "",
  caption,
  loading = "lazy",
  width = 900,
  height = 680,
  parallaxDepth,
  onOpen,
}: RevealImageProps) {
  const frame = (
    <>
      <img src={image.src} width={width} height={height} alt={image.alt} loading={loading} />
      {caption ? <span className="image-caption">{caption}</span> : null}
    </>
  );

  return (
    <figure
      className={`reveal-image ${className}`}
      data-reveal-image
      data-parallax-image={parallaxDepth ? "true" : undefined}
      data-parallax-depth={parallaxDepth}
    >
      {onOpen ? (
        <button type="button" className="image-open-button" onClick={onOpen} aria-label={`Open ${caption || image.alt}`}>
          {frame}
        </button>
      ) : (
        frame
      )}
    </figure>
  );
}
