export default {
  name: "c486",
  description: "Auto command c486",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c486")
  }
}
