export default {
  name: "c332",
  description: "Auto command c332",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c332")
  }
}
