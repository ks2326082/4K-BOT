export default {
  name: "c411",
  description: "Auto command c411",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c411")
  }
}
