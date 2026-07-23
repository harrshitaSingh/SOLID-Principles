import "./style.css";
import { Shop } from "../src/shop";
import { LocalStorageOrderRepository } from "../src/isp/LocalStorageOrderRepository";
import {
  runSrpDemo,
  runOcpDemo,
  runLspDemo,
  runIspDemo,
  runDipDemo,
} from "../src/demo";
import {
  DISCOUNT_OPTIONS,
  PAYMENT_OPTIONS,
  PROJECT,
  type DiscountOption,
  type PaymentOption,
} from "../src/constants";
import type { OrderInput } from "../src/srp/OrderValidator";

const shop = new Shop(new LocalStorageOrderRepository());
const app = document.getElementById("app")!;

const state = {
  customer: "cust-42",
  itemName: "",
  itemPrice: "",
  items: [{ name: "Notebook", price: 12.99 }, { name: "Pen", price: 2.5 }],
  discount: "percent" as DiscountOption,
  payment: "card" as PaymentOption,
  dipDiscount: "percent" as DiscountOption,
  dipPayment: "card" as PaymentOption,
  lastReceipt: "",
  message: "",
};

const money = (n: number) => `$${n.toFixed(2)}`;
const orderInput = (): OrderInput => ({ customerId: state.customer, items: state.items });

function card(key: string, letter: string, slug: string, title: string, summary: string, body: string, wide = false) {
  return `<article class="card card-${slug}${wide ? " wide" : ""}" id="card-${key}">
    <div class="card-header"><span class="badge badge-${key}">${letter}</span><div><h2>${title}</h2><p>${summary}</p></div></div>${body}</article>`;
}

function select(
  id: string,
  label: string,
  value: string,
  options: readonly { value: string; label: string }[]
) {
  return `<div class="field"><label for="${id}">${label}</label><select id="${id}">${options.map((o) => `<option value="${o.value}" ${o.value === value ? "selected" : ""}>${o.label}</option>`).join("")}</select></div>`;
}

function shopPanel() {
  const stats = shop.stats();
  const history = shop.getHistory();

  return `
    <section class="shop">
      <h2>Place an order</h2>
      <p class="hint">Real mini-checkout — orders save in your browser.</p>
      <div class="shop-form">
        <div class="field"><label for="customer">Customer</label><input id="customer" value="${state.customer}" /></div>
        <div class="field"><label for="item-name">Item</label><input id="item-name" placeholder="e.g. Mug" value="${state.itemName}" /></div>
        <div class="field"><label for="item-price">Price</label><input id="item-price" type="number" step="0.01" placeholder="9.99" value="${state.itemPrice}" /></div>
        <div class="field field-action"><button type="button" id="add-item" class="btn-secondary">+ Add item</button></div>
      </div>
      <ul class="cart">${state.items.map((i) => `<li>${i.name} — ${money(i.price)}</li>`).join("") || "<li>No items yet</li>"}</ul>
      <div class="shop-actions">
        ${select("shop-discount", "Discount", state.discount, DISCOUNT_OPTIONS)}
        ${select("shop-payment", "Payment", state.payment, PAYMENT_OPTIONS)}
        <div class="field field-action"><button type="button" id="checkout">Checkout</button></div>
        <div class="field field-action"><button type="button" id="download-receipt" class="btn-secondary" ${state.lastReceipt ? "" : "disabled"}>Download receipt</button></div>
      </div>
      <p class="status">${state.message}</p>
      <div class="stats"><span>${stats.count} orders</span><span>${money(stats.revenue)} revenue</span></div>
      <div class="history">
        <h3>Order history</h3>
        ${history.length ? history.map((o) => `<div class="history-row"><span class="history-customer">${o.customerId}</span><span class="history-total">${money(o.total)}</span><span class="history-date">${new Date(o.createdAt).toLocaleString()}</span></div>`).join("") : "<p class='hint'>No orders yet — try checkout above.</p>"}
      </div>
    </section>`;
}

function render() {
  const srp = runSrpDemo();
  const ocp = runOcpDemo(state.dipDiscount);
  const lsp = runLspDemo(state.dipPayment);
  const isp = runIspDemo();
  const dip = runDipDemo(state.dipPayment, state.dipDiscount);

  app.innerHTML = `
    <header class="hero">
      <p class="project-tag">${PROJECT.name}</p>
      <h1>${PROJECT.tagline}</h1>
      <p class="project-desc">${PROJECT.description}</p>
    </header>
    ${shopPanel()}
    <section class="learn"><h2>How SOLID powers this shop</h2><div class="grid">
      ${card("s", "S", "srp", srp.title, srp.summary, `<pre>${srp.errors.length ? srp.errors.join("\n") : srp.receipt}</pre>`)}
      ${card("o", "O", "ocp", ocp.title, ocp.summary, `${select("ocp-discount", "Discount", state.dipDiscount, DISCOUNT_OPTIONS)}<pre>${ocp.strategies.map((s) => `${s.label}: ${money(s.total)}`).join("\n")}</pre>`)}
      ${card("l", "L", "lsp", lsp.title, lsp.summary, `${select("lsp-payment", "Payment", state.dipPayment, PAYMENT_OPTIONS)}<pre>${lsp.results.map((r) => r.message).join("\n")}</pre>`)}
      ${card("i", "I", "isp", isp.title, isp.summary, `<pre>${isp.interfaces.join("\n")}\n\n${isp.implementations.join("\n")}</pre>`)}
      ${card("d", "D", "dip", dip.title, dip.summary, `<pre>${dip.notifications[0]?.message ?? "OrderService wires all dependencies."}</pre>`, true)}
    </div></section>`;

  bind();
}

function bind() {
  app.querySelector<HTMLInputElement>("#customer")?.addEventListener("input", (e) => {
    state.customer = (e.currentTarget as HTMLInputElement).value;
  });
  app.querySelector<HTMLInputElement>("#item-name")?.addEventListener("input", (e) => {
    state.itemName = (e.currentTarget as HTMLInputElement).value;
  });
  app.querySelector<HTMLInputElement>("#item-price")?.addEventListener("input", (e) => {
    state.itemPrice = (e.currentTarget as HTMLInputElement).value;
  });

  app.querySelector("#add-item")?.addEventListener("click", () => {
    const price = Number(state.itemPrice);
    if (!state.itemName.trim() || !price || price <= 0) {
      state.message = "Enter a valid item name and price.";
      render();
      return;
    }
    state.items.push({ name: state.itemName.trim(), price });
    state.itemName = "";
    state.itemPrice = "";
    state.message = "Item added.";
    render();
  });

  app.querySelector("#checkout")?.addEventListener("click", () => {
    try {
      const result = shop.placeOrder(orderInput(), state.payment, state.discount);
      state.lastReceipt = result.receipt;
      state.message = result.message;
    } catch (err) {
      state.message = err instanceof Error ? err.message : "Checkout failed.";
    }
    render();
  });

  app.querySelector("#download-receipt")?.addEventListener("click", () => {
    if (!state.lastReceipt) return;
    const blob = new Blob([state.lastReceipt], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `solidshop-receipt-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  app.querySelector("#shop-discount")?.addEventListener("change", (e) => { state.discount = (e.target as HTMLSelectElement).value as DiscountOption; render(); });
  app.querySelector("#shop-payment")?.addEventListener("change", (e) => { state.payment = (e.target as HTMLSelectElement).value as PaymentOption; render(); });
  app.querySelector("#ocp-discount")?.addEventListener("change", (e) => { state.dipDiscount = (e.target as HTMLSelectElement).value as DiscountOption; render(); });
  app.querySelector("#lsp-payment")?.addEventListener("change", (e) => { state.dipPayment = (e.target as HTMLSelectElement).value as PaymentOption; render(); });
}

render();
