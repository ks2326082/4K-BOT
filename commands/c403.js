export default {
  name: "c403",
  description: "Auto command c403",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c403")
  }
}
