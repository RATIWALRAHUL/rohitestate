import type { ReactNode } from "react";

export function Tag({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="tag">
      {icon && <span className="tag-icon">{icon}</span>}
      {children}
    </span>
  );
}
