export default {
  name: "c380",
  description: "Auto command c380",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c380")
  }
}
