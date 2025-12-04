export default {
  name: "c385",
  description: "Auto command c385",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c385")
  }
}
