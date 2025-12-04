export default {
  name: "c289",
  description: "Auto command c289",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c289")
  }
}
