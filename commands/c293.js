export default {
  name: "c293",
  description: "Auto command c293",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c293")
  }
}
