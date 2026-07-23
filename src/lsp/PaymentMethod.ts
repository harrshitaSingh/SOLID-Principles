/**
 * L — Liskov Substitution Principle
 * Any PaymentMethod implementation can replace another without breaking the system.
 */
export interface PaymentMethod {
  pay(amount: number): { success: boolean; message: string };
}

export class CreditCardPayment implements PaymentMethod {
  constructor(private readonly cardNumber: string) {}

  pay(amount: number): { success: boolean; message: string } {
    return {
      success: true,
      message: `Charged $${amount.toFixed(2)} to card ending ${this.cardNumber.slice(-4)}`,
    };
  }
}

export class PayPalPayment implements PaymentMethod {
  constructor(private readonly email: string) {}

  pay(amount: number): { success: boolean; message: string } {
    return {
      success: true,
      message: `Charged $${amount.toFixed(2)} via PayPal (${this.email})`,
    };
  }
}

export class PaymentProcessor {
  process(payment: PaymentMethod, amount: number): string {
    const result = payment.pay(amount);
    if (!result.success) {
      throw new Error(result.message);
    }
    return result.message;
  }
}
