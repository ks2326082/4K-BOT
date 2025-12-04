export default {
  name: "c327",
  description: "Auto command c327",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c327")
  }
}
