export default {
  name: "c061",
  description: "Auto command c061",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c061")
  }
}
