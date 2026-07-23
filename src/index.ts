import { runAllDemos } from "./demo.js";
import { PROJECT } from "./constants.js";

const d = runAllDemos();

console.log(`=== ${PROJECT.name} ===`);
console.log(`${PROJECT.tagline}\n`);
console.log("S:", d.srp.classes.join(", "));
console.log(d.srp.receipt, "\n");
console.log("O:", d.ocp.strategies.map((s) => `${s.label}: $${s.total.toFixed(2)}`).join(" | "));
console.log("L:", d.lsp.results.map((r) => r.message).join(" | "));
console.log("I:", d.isp.interfaces.join(", "));
console.log("D:", d.dip.notifications[0]?.message ?? "order placed");
