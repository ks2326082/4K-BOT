export default {
  name: "c200",
  description: "Auto command c200",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c200")
  }
}
