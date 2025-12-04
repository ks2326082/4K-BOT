export default {
  name: "c147",
  description: "Auto command c147",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c147")
  }
}
