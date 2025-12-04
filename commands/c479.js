export default {
  name: "c479",
  description: "Auto command c479",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c479")
  }
}
