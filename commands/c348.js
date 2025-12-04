export default {
  name: "c348",
  description: "Auto command c348",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c348")
  }
}
