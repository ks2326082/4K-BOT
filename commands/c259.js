export default {
  name: "c259",
  description: "Auto command c259",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c259")
  }
}
