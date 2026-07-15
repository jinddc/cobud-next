import { FeatureNavigation } from "./components/feature-navigation";
import { FeatureGrid } from "./components/feature-grid";
import { HeroScene } from "./components/hero-scene";
import { homepageMock } from "./homepage.mock";

export function Homepage() {
  return (
    <main>
      <HeroScene data={homepageMock.hero} />
      <FeatureNavigation data={homepageMock.navigation} />
      <FeatureGrid data={homepageMock.features} />
    </main>
  );
}
