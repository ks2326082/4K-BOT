export default {
  name: "c204",
  description: "Auto command c204",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c204")
  }
}
