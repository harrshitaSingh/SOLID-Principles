/**
 * I — Interface Segregation Principle
 * Small, focused interfaces instead of one "god" interface.
 */

export interface ReadableRepository<T> {
  findById(id: string): T | undefined;
}

export interface WritableRepository<T> {
  save(entity: T): void;
}

export interface Notifier {
  send(recipient: string, message: string): void;
}

export interface Order {
  id: string;
  customerId: string;
  total: number;
  items: { name: string; price: number }[];
  payment: string;
  createdAt: string;
}
