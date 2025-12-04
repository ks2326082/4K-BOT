export default {
  name: "c039",
  description: "Auto command c039",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c039")
  }
}
