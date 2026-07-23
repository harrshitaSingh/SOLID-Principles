/**
 * S — Single Responsibility Principle
 * Separate class for formatting/printing receipts (not validation or payment).
 */
import type { OrderInput } from "./OrderValidator.js";

export class OrderReceiptPrinter {
  print(order: OrderInput, total: number): string {
    const lines = order.items.map(
      (item) => `  - ${item.name}: $${item.price.toFixed(2)}`
    );
    return [
      `Receipt for customer ${order.customerId}`,
      ...lines,
      `Total: $${total.toFixed(2)}`,
    ].join("\n");
  }
}
