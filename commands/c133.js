export default {
  name: "c133",
  description: "Auto command c133",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c133")
  }
}
