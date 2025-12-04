export default {
  name: "c324",
  description: "Auto command c324",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c324")
  }
}
