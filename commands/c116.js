export default {
  name: "c116",
  description: "Auto command c116",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c116")
  }
}
