import { KitchenArtwork } from './KitchenArtwork';
import { CoffeeShopArtwork } from './CoffeeShopArtwork';
import { HealthClinicArtwork } from './HealthClinicArtwork';

export function SceneArtwork({ sceneId }: { sceneId: string }) {
  switch (sceneId) {
    case 'unit-03-kitchen':
      return <KitchenArtwork />;
    case 'unit-04-coffee-shop':
      return <CoffeeShopArtwork />;
    case 'unit-06-health-insurance':
      return <HealthClinicArtwork />;
    default:
      return <KitchenArtwork />;
  }
}
