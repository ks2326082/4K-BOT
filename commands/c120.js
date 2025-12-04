export default {
  name: "c120",
  description: "Auto command c120",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c120")
  }
}
