import type { Order, ReadableRepository, WritableRepository } from "./Interfaces.js";

const KEY = "solidshop-orders";

export class LocalStorageOrderRepository
  implements ReadableRepository<Order>, WritableRepository<Order>
{
  findById(id: string): Order | undefined {
    return this.all().find((order) => order.id === id);
  }

  save(order: Order): void {
    const orders = this.all().filter((o) => o.id !== order.id);
    orders.unshift(order);
    localStorage.setItem(KEY, JSON.stringify(orders));
  }

  all(): Order[] {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  }

  clear(): void {
    localStorage.removeItem(KEY);
  }
}
