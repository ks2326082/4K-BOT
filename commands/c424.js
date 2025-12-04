export default {
  name: "c424",
  description: "Auto command c424",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c424")
  }
}
