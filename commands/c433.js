export default {
  name: "c433",
  description: "Auto command c433",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c433")
  }
}
