import { renderEverydayHomeObject } from './EverydayHomeArt';
import { renderFoodClothingHealthObject } from './FoodClothingHealthArt';
import { renderCityTransitWorkObject } from './CityTransitWorkArt';
import { renderScienceNatureLeisureObject } from './ScienceNatureLeisureArt';
import type { ConcreteArtProps } from './types';

/**
 * Renders any of the 153 concrete full-color Ligne-Claire object illustrations
 * inside a 200x160 local coordinate space (centered at 100, 80).
 */
export function ConcreteObjectIllustration({ subject, accent }: ConcreteArtProps) {
  return (
    renderEverydayHomeObject(subject, accent) ??
    renderFoodClothingHealthObject(subject, accent) ??
    renderCityTransitWorkObject(subject, accent) ??
    renderScienceNatureLeisureObject(subject, accent) ??
    renderEverydayHomeObject('book-stack', accent)
  );
}
