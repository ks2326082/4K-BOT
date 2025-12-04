export default {
  name: "c336",
  description: "Auto command c336",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c336")
  }
}
