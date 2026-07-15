import type { IconSource } from "@/components/ui/icon";

export type FeatureNavigationItem = {
  label: string;
  href: string;
  icon: IconSource | "check";
};

export type FeatureNavigationData = {
  label: string;
  items: FeatureNavigationItem[];
};
