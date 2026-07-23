import type { Notifier } from "./Interfaces.js";

export class InAppNotifier implements Notifier {
  messages: { recipient: string; message: string }[] = [];

  send(recipient: string, message: string): void {
    this.messages.push({ recipient, message });
  }

  clear(): void {
    this.messages = [];
  }
}
