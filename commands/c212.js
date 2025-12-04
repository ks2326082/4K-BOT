export default {
  name: "c212",
  description: "Auto command c212",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c212")
  }
}
