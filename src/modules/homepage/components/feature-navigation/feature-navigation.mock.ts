import { Boxes, LayoutDashboard } from "lucide-react";

import type { FeatureNavigationData } from "./feature-navigation.types";

export const featureNavigationMock: FeatureNavigationData = {
  label: "Feature navigation",
  items: [
    { label: "Overview", href: "#overview", icon: LayoutDashboard },
    { label: "Components", href: "#components", icon: Boxes },
    { label: "Verification", href: "#verification", icon: "check" },
  ],
};
