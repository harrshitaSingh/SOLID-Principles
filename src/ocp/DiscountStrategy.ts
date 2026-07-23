/**
 * O — Open/Closed Principle
 * Open for extension (new strategies), closed for modification (calculator stays the same).
 */
export interface DiscountStrategy {
  apply(total: number): number;
}

export class NoDiscount implements DiscountStrategy {
  apply(total: number): number {
    return total;
  }
}

export class PercentageDiscount implements DiscountStrategy {
  constructor(private readonly percent: number) {}

  apply(total: number): number {
    return total * (1 - this.percent / 100);
  }
}

export class FixedAmountDiscount implements DiscountStrategy {
  constructor(private readonly amount: number) {}

  apply(total: number): number {
    return Math.max(0, total - this.amount);
  }
}
