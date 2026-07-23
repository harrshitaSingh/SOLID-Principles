import { OrderValidator } from "./srp/OrderValidator.js";
import { OrderReceiptPrinter } from "./srp/OrderReceiptPrinter.js";
import { OrderTotalCalculator } from "./ocp/OrderTotalCalculator.js";
import { NoDiscount, PercentageDiscount, FixedAmountDiscount } from "./ocp/DiscountStrategy.js";
import { CreditCardPayment, PayPalPayment, PaymentProcessor } from "./lsp/PaymentMethod.js";
import { InAppNotifier } from "./isp/InAppNotifier.js";
import { OrderService } from "./dip/OrderService.js";
import type { OrderInput } from "./srp/OrderValidator.js";
import type { DiscountOption, PaymentOption } from "./constants.js";
import type { Order } from "./isp/Interfaces.js";

export interface OrderStore {
  findById(id: string): Order | undefined;
  save(order: Order): void;
  all(): Order[];
}

function discounts() {
  return {
    none: new NoDiscount(),
    percent: new PercentageDiscount(10),
    fixed: new FixedAmountDiscount(5),
  };
}

function payments(card: string) {
  return {
    card: new CreditCardPayment(card),
    paypal: new PayPalPayment("user@example.com"),
  };
}

export class Shop {
  private readonly service: OrderService;
  private readonly printer = new OrderReceiptPrinter();
  private readonly notifier = new InAppNotifier();

  constructor(private readonly repo: OrderStore) {
    this.service = new OrderService(
      new OrderValidator(),
      new OrderTotalCalculator(),
      new PaymentProcessor(),
      repo,
      this.notifier
    );
  }

  placeOrder(input: OrderInput, payment: PaymentOption, discount: DiscountOption) {
    const order = this.service.placeOrder(
      input,
      payments("4242424242424242")[payment],
      discounts()[discount]
    );
    return {
      order,
      receipt: this.printer.print(input, order.total),
      message: this.notifier.messages.at(-1)?.message ?? "",
    };
  }

  getHistory(): Order[] {
    return this.repo.all();
  }

  stats() {
    const orders = this.getHistory();
    return {
      count: orders.length,
      revenue: orders.reduce((sum, order) => sum + order.total, 0),
    };
  }
}
