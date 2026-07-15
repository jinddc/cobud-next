import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

import { iconSizeValues, type IconAccessibility, type IconSize } from "./icon.types";

type SpriteIconProps = IconAccessibility & {
  name: string;
  spriteUrl?: string;
  size?: IconSize;
  className?: string;
  viewBox?: string;
};

function resolveIconSize(size: IconSize) {
  return typeof size === "number" ? size : iconSizeValues[size];
}

export function SpriteIcon({
  name,
  spriteUrl = "/icons/sprite.svg",
  size = "md",
  className,
  viewBox = "0 0 24 24",
  decorative = true,
  label,
}: SpriteIconProps) {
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
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox={viewBox}
        width="100%"
        height="100%"
      >
        <use href={`${spriteUrl}#${name}`} />
      </svg>
    </span>
  );
}
