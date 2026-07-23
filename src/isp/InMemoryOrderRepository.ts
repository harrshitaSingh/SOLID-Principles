import type { Order, ReadableRepository, WritableRepository } from "./Interfaces.js";

export class InMemoryOrderRepository
  implements ReadableRepository<Order>, WritableRepository<Order>
{
  private orders = new Map<string, Order>();

  findById(id: string): Order | undefined {
    return this.orders.get(id);
  }

  save(order: Order): void {
    this.orders.set(order.id, order);
  }

  all(): Order[] {
    return [...this.orders.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}
