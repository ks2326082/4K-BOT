export default {
  name: "c368",
  description: "Auto command c368",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c368")
  }
}
