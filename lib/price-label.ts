import type { ProductItem } from "@/data/boutique-data";

/** Card label when a design's variants have different prices. Unpriced variants never set the "From" price. */
export function variantPriceLabel(variants: ProductItem[]): string | null {
  const priced = variants.filter((item) => item.priceNum > 0);
  if (!priced.length || variants.every((item) => item.priceNum === variants[0].priceNum)) return null;
  const lowest = priced.reduce((low, item) => (item.priceNum < low.priceNum ? item : low));
  return `From ${lowest.price}`;
}
