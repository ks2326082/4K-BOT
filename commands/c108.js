export default {
  name: "c108",
  description: "Auto command c108",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c108")
  }
}
