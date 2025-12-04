export default {
  name: "c451",
  description: "Auto command c451",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c451")
  }
}
