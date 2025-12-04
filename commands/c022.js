export default {
  name: "c022",
  description: "Auto command c022",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c022")
  }
}
