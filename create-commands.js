// create-commands.js
import fs from "fs";
import path from "path";

const cmdDir = path.join(process.cwd(), "commands");
if (!fs.existsSync(cmdDir)) fs.mkdirSync(cmdDir, { recursive: true });

// cantidad por argumento (default 500)
const n = parseInt(process.argv[2] || "500", 10);

for (let i = 1; i <= n; i++) {
  const name = `c${String(i).padStart(3, "0")}`; // c001 ...
  const file = path.join(cmdDir, `${name}.js`);
  const content = `export default {
  name: "${name}",
  description: "Auto command ${name}",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática ${name}")
  }
}
`;
  fs.writeFileSync(file, content);
}

console.log("✅ Creados", n, "comandos en", cmdDir);
