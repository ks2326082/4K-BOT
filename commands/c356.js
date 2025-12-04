export default {
  name: "c356",
  description: "Auto command c356",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c356")
  }
}
