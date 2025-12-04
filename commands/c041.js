export default {
  name: "c041",
  description: "Auto command c041",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c041")
  }
}
