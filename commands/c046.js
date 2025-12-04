export default {
  name: "c046",
  description: "Auto command c046",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c046")
  }
}
