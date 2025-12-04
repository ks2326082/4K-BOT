export default {
  name: "c203",
  description: "Auto command c203",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c203")
  }
}
