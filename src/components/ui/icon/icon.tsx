import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

import {
  iconSizeValues,
  type IconAccessibility,
  type IconSize,
  type IconSource,
} from "./icon.types";

type IconProps = IconAccessibility & {
  source: IconSource;
  size?: IconSize;
  className?: string;
  strokeWidth?: number;
};

function resolveIconSize(size: IconSize) {
  return typeof size === "number" ? size : iconSizeValues[size];
}

export function Icon({
  source: Source,
  size = "md",
  className,
  decorative = true,
  label,
  strokeWidth,
}: IconProps) {
  const resolvedSize = resolveIconSize(size);
  const style = {
    "--icon-size": `${resolvedSize}px`,
  } as CSSProperties;

  return (
    <span
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
      data-icon-size={size}
      className={cn("icon-frame", className)}
      style={style}
    >
      <Source
        aria-hidden="true"
        focusable="false"
        width="100%"
        height="100%"
        strokeWidth={strokeWidth}
      />
    </span>
  );
}
