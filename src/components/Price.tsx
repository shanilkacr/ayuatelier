import type { Product } from "@/lib/commerce/types";

export function formatMoney(amount: number, currencyCode: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <span className={`label ${className}`}>
      {product.priceOnRequest
        ? "Price on request"
        : formatMoney(product.price.amount, product.price.currencyCode)}
    </span>
  );
}
