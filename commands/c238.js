export default {
  name: "c238",
  description: "Auto command c238",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c238")
  }
}
