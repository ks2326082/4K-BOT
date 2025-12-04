export default {
  name: "c387",
  description: "Auto command c387",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c387")
  }
}
