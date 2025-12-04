export default {
  name: "c080",
  description: "Auto command c080",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c080")
  }
}
