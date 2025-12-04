export default {
  name: "c174",
  description: "Auto command c174",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c174")
  }
}
