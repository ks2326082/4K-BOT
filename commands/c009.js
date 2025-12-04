export default {
  name: "c009",
  description: "Auto command c009",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c009")
  }
}
