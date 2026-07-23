/**
 * D — Dependency Inversion Principle
 * High-level OrderService depends on abstractions, not concrete classes.
 */
import { newId } from "../id.js";
import type { DiscountStrategy } from "../ocp/DiscountStrategy.js";
import type { PaymentMethod } from "../lsp/PaymentMethod.js";
import type { OrderInput } from "../srp/OrderValidator.js";
import { OrderValidator } from "../srp/OrderValidator.js";
import { OrderTotalCalculator } from "../ocp/OrderTotalCalculator.js";
import { PaymentProcessor } from "../lsp/PaymentMethod.js";
import type { Notifier, Order, WritableRepository } from "../isp/Interfaces.js";

export class OrderService {
  constructor(
    private readonly validator: OrderValidator,
    private readonly calculator: OrderTotalCalculator,
    private readonly paymentProcessor: PaymentProcessor,
    private readonly repository: WritableRepository<Order>,
    private readonly notifier: Notifier
  ) {}

  placeOrder(
    input: OrderInput,
    payment: PaymentMethod,
    discount: DiscountStrategy
  ): Order {
    const errors = this.validator.validate(input);
    if (errors.length > 0) {
      throw new Error(errors.join(" "));
    }

    const total = this.calculator.calculate(input.items, discount);
    const paymentMessage = this.paymentProcessor.process(payment, total);

    const order: Order = {
      id: newId(),
      customerId: input.customerId,
      total,
      items: input.items,
      payment: paymentMessage,
      createdAt: new Date().toISOString(),
    };

    this.repository.save(order);
    this.notifier.send(
      input.customerId,
      `Order ${order.id} confirmed. ${paymentMessage}`
    );

    return order;
  }
}
