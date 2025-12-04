export default {
  name: "c271",
  description: "Auto command c271",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c271")
  }
}
