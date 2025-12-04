export default {
  name: "c462",
  description: "Auto command c462",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c462")
  }
}
