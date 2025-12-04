export default {
  name: "c384",
  description: "Auto command c384",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c384")
  }
}
