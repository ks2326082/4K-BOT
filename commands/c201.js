export default {
  name: "c201",
  description: "Auto command c201",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c201")
  }
}
