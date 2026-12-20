import {
  Shirt, ShoppingBag, Tag, Watch, Glasses, Gem, Footprints, Backpack,
  Soup, ChefHat, Citrus, Scissors, Sparkles, Flower2,
  ShoppingBasket, Carrot, Apple, Grape, Banana, Salad, Wheat, Coffee,
  MountainSnow, Plane, Luggage,
  Smile, Stethoscope, CalendarCheck, ShieldCheck, Building2, House, KeyRound, MapPin,
  BedDouble, Bath, Ruler, PawPrint, Dog, Cat, Heart, Bone, Syringe,
} from "lucide-react";

// Íconos de línea usados en los ejemplos (en vez de emojis, para un look uniforme y profesional).
export const ICONOS = {
  Shirt, ShoppingBag, Tag, Watch, Glasses, Gem, Footprints, Backpack,
  Soup, ChefHat, Citrus, Scissors, Sparkles, Flower2,
  ShoppingBasket, Carrot, Apple, Grape, Banana, Salad, Wheat, Coffee,
  MountainSnow, Plane, Luggage,
  Smile, Stethoscope, CalendarCheck, ShieldCheck, Building2, House, KeyRound, MapPin,
  BedDouble, Bath, Ruler, PawPrint, Dog, Cat, Heart, Bone, Syringe,
};

export function Ico({ nombre, ...props }) {
  const C = ICONOS[nombre];
  return C ? <C strokeWidth={1.4} aria-hidden="true" {...props} /> : null;
}
