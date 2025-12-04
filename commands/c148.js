export default {
  name: "c148",
  description: "Auto command c148",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c148")
  }
}
