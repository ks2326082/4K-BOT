export default {
  name: "c283",
  description: "Auto command c283",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c283")
  }
}
