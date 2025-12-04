export default {
  name: "c225",
  description: "Auto command c225",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c225")
  }
}
