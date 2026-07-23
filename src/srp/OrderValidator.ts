/**
 * S — Single Responsibility Principle
 * This class has ONE job: validate order data.
 */
export interface OrderInput {
  customerId: string;
  items: { name: string; price: number }[];
}

export class OrderValidator {
  validate(order: OrderInput): string[] {
    const errors: string[] = [];

    if (!order.customerId.trim()) {
      errors.push("Customer ID is required.");
    }
    if (order.items.length === 0) {
      errors.push("Order must contain at least one item.");
    }
    if (order.items.some((item) => item.price <= 0)) {
      errors.push("All item prices must be positive.");
    }

    return errors;
  }
}
