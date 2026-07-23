import type { DiscountStrategy } from "./DiscountStrategy.js";

export class OrderTotalCalculator {
  calculate(
    items: { price: number }[],
    discount: DiscountStrategy
  ): number {
    const subtotal = items.reduce((sum, item) => sum + item.price, 0);
    return discount.apply(subtotal);
  }
}
