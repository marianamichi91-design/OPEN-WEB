import {
  Shirt, ShoppingBag, Tag, Watch, Glasses, Gem, Footprints, Backpack,
  Soup, ChefHat, Citrus, Scissors, Sparkles, Flower2,
  ShoppingBasket, Carrot, Apple, Grape, Banana, Salad, Wheat, Coffee,
  MountainSnow, Plane, Luggage,
} from "lucide-react";

// Íconos de línea usados en los ejemplos (en vez de emojis, para un look uniforme y profesional).
export const ICONOS = {
  Shirt, ShoppingBag, Tag, Watch, Glasses, Gem, Footprints, Backpack,
  Soup, ChefHat, Citrus, Scissors, Sparkles, Flower2,
  ShoppingBasket, Carrot, Apple, Grape, Banana, Salad, Wheat, Coffee,
  MountainSnow, Plane, Luggage,
};

export function Ico({ nombre, ...props }) {
  const C = ICONOS[nombre];
  return C ? <C strokeWidth={1.4} aria-hidden="true" {...props} /> : null;
}
