export default {
  name: "c354",
  description: "Auto command c354",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c354")
  }
}
