export default {
  name: "c244",
  description: "Auto command c244",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c244")
  }
}
