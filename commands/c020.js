export default {
  name: "c020",
  description: "Auto command c020",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c020")
  }
}
