export default {
  name: "c003",
  description: "Auto command c003",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c003")
  }
}
