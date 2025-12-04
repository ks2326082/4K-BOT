export default {
  name: "c123",
  description: "Auto command c123",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c123")
  }
}
