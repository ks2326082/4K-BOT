export default {
  name: "c025",
  description: "Auto command c025",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c025")
  }
}
