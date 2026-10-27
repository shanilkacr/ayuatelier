import type { LucideIcon } from "lucide-react";
import {
  Columns3,
  Image,
  LayoutGrid,
  ListOrdered,
  Megaphone,
  Minus,
  ShoppingBag,
  Sparkles,
  Type,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  HomeHero: Image,
  PageHero: Image,
  LayoutHero: Image,
  BrandPoints: Sparkles,
  ImageText: Columns3,
  Steps: ListOrdered,
  Statement: Type,
  EditorialPair: Columns3,
  FeaturedProducts: ShoppingBag,
  CollectionsList: LayoutGrid,
  RequestSection: Megaphone,
  StatementCta: Megaphone,
  Cta: Megaphone,
  Rule: Minus,
};

export function blockIcon(name: string): LucideIcon {
  return ICONS[name] ?? LayoutGrid;
}
