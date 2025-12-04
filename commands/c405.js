export default {
  name: "c405",
  description: "Auto command c405",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c405")
  }
}
