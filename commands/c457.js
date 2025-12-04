export default {
  name: "c457",
  description: "Auto command c457",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c457")
  }
}
