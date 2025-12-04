export default {
  name: "c057",
  description: "Auto command c057",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c057")
  }
}
