export default {
  name: "c494",
  description: "Auto command c494",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c494")
  }
}
