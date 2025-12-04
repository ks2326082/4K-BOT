export default {
  name: "c052",
  description: "Auto command c052",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c052")
  }
}
