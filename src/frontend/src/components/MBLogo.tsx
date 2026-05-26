interface MBLogoProps {
  size?: number;
  className?: string;
}

export function MBLogo({ size = 36, className = "" }: MBLogoProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        boxShadow:
          "0 0 0 2px oklch(0.62 0.27 42), 0 0 12px oklch(0.62 0.27 42 / 0.6), 0 0 24px oklch(0.62 0.27 42 / 0.3)",
        backgroundColor: "oklch(0.08 0.01 270)",
        padding: "3px",
      }}
    >
      <img
        src="/assets/mariyam-logo.png"
        alt="Mariyam Babbar"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "center center",
          display: "block",
          borderRadius: "inherit",
        }}
      />
    </div>
  );
}

export default MBLogo;
