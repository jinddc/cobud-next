import type { FeatureGridData } from "./feature-grid.types";
export const featureGridMock: FeatureGridData = {
  eyebrow: "Included conventions",
  title: "A small system that stays close to the design and repository.",
  items: [
    {
      title: "Module ownership",
      description: "Page-specific sections stay inside their owning module.",
    },
    {
      title: "Semantic tokens",
      description: "Repeated values become tokens while one-off composition stays local.",
    },
    {
      title: "Storybook states",
      description:
        "Reusable components document meaningful responsive and interaction states.",
    },
    {
      id: "verification",
      title: "Focused verification",
      description:
        "Tests cover observable behavior while browser review checks the interface.",
    },
  ],
};
