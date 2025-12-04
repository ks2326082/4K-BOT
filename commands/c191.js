export default {
  name: "c191",
  description: "Auto command c191",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c191")
  }
}
