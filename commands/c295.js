export default {
  name: "c295",
  description: "Auto command c295",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c295")
  }
}
