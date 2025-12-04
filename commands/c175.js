export default {
  name: "c175",
  description: "Auto command c175",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c175")
  }
}
