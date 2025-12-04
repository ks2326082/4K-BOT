export default {
  name: "c051",
  description: "Auto command c051",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c051")
  }
}
