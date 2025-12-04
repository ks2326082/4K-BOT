export default {
  name: "c456",
  description: "Auto command c456",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c456")
  }
}
