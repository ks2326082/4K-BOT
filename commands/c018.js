export default {
  name: "c018",
  description: "Auto command c018",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c018")
  }
}
