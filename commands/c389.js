export default {
  name: "c389",
  description: "Auto command c389",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c389")
  }
}
