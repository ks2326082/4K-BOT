export default {
  name: "c444",
  description: "Auto command c444",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c444")
  }
}
