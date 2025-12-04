export default {
  name: "c153",
  description: "Auto command c153",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c153")
  }
}
