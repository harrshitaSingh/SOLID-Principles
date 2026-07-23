import { OrderValidator } from "./srp/OrderValidator.js";
import { OrderReceiptPrinter } from "./srp/OrderReceiptPrinter.js";
import { OrderTotalCalculator } from "./ocp/OrderTotalCalculator.js";
import { NoDiscount, PercentageDiscount, FixedAmountDiscount } from "./ocp/DiscountStrategy.js";
import { CreditCardPayment, PayPalPayment, PaymentProcessor } from "./lsp/PaymentMethod.js";
import { InMemoryOrderRepository } from "./isp/InMemoryOrderRepository.js";
import { InAppNotifier } from "./isp/InAppNotifier.js";
import { OrderService } from "./dip/OrderService.js";
import {
  DISCOUNT_OPTIONS,
  PRINCIPLES,
  SAMPLE_ORDER,
  type DiscountOption,
  type PaymentOption,
} from "./constants.js";

const meta = (key: (typeof PRINCIPLES)[number]["key"]) => PRINCIPLES.find((p) => p.key === key)!;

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

export function runSrpDemo() {
  const m = meta("s");
  const subtotal = SAMPLE_ORDER.items.reduce((s, i) => s + i.price, 0);
  return {
    ...m,
    classes: ["OrderValidator", "OrderReceiptPrinter"],
    errors: new OrderValidator().validate(SAMPLE_ORDER),
    receipt: new OrderReceiptPrinter().print(SAMPLE_ORDER, subtotal),
  };
}

export function runOcpDemo(discount: DiscountOption = "percent") {
  const m = meta("o");
  const calc = new OrderTotalCalculator();
  const d = discounts();
  const subtotal = SAMPLE_ORDER.items.reduce((s, i) => s + i.price, 0);
  return {
    ...m,
    subtotal,
    selected: discount,
    strategies: DISCOUNT_OPTIONS.map(({ value, label }) => ({
      key: value,
      label,
      total: calc.calculate(SAMPLE_ORDER.items, d[value]),
    })),
  };
}

export function runLspDemo(payment: PaymentOption = "card") {
  const m = meta("l");
  const processor = new PaymentProcessor();
  const p = payments("4111111111111111");
  const amount = 15.49;
  const results = (Object.entries(p) as [PaymentOption, typeof p.card][]).map(([key, method]) => ({
    key,
    message: processor.process(method, amount),
  }));
  return { ...m, selected: payment, results };
}

export function runIspDemo() {
  const m = meta("i");
  return {
    ...m,
    interfaces: ["ReadableRepository", "WritableRepository", "Notifier"],
    implementations: ["InMemoryOrderRepository", "InAppNotifier"],
  };
}

export function runDipDemo(payment: PaymentOption = "card", discount: DiscountOption = "percent") {
  const m = meta("d");
  const repo = new InMemoryOrderRepository();
  const notifier = new InAppNotifier();
  const service = new OrderService(
    new OrderValidator(),
    new OrderTotalCalculator(),
    new PaymentProcessor(),
    repo,
    notifier
  );
  const order = service.placeOrder(
    SAMPLE_ORDER,
    payments("4242424242424242")[payment],
    discounts()[discount]
  );
  return { ...m, order, notifications: notifier.messages, saved: !!repo.findById(order.id) };
}

export function runAllDemos() {
  return { srp: runSrpDemo(), ocp: runOcpDemo(), lsp: runLspDemo(), isp: runIspDemo(), dip: runDipDemo() };
}
