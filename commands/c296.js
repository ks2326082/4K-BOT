export default {
  name: "c296",
  description: "Auto command c296",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c296")
  }
}
