export default {
  name: "c410",
  description: "Auto command c410",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c410")
  }
}
