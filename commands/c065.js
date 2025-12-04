export default {
  name: "c065",
  description: "Auto command c065",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c065")
  }
}
