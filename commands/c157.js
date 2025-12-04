export default {
  name: "c157",
  description: "Auto command c157",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c157")
  }
}
