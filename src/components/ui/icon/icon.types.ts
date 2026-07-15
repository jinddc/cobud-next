import type { ElementType, SVGProps } from "react";

export const iconSizeValues = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;

export type IconSize = keyof typeof iconSizeValues | number;

export type IconSource = ElementType<SVGProps<SVGSVGElement>>;

export type IconAccessibility =
  | {
      decorative?: true;
      label?: never;
    }
  | {
      decorative: false;
      label: string;
    };
