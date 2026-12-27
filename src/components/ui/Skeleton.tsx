import styles from "./Skeleton.module.css";

export function Skeleton({
  width = "100%",
  height = 14,
  className,
}: {
  width?: string | number;
  height?: string | number | "auto";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`${styles.block} ${className ?? ""}`}
      style={{ width, height: height === "auto" ? undefined : height }}
    />
  );
}
