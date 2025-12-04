export default {
  name: "c440",
  description: "Auto command c440",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c440")
  }
}
