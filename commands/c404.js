export default {
  name: "c404",
  description: "Auto command c404",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c404")
  }
}
