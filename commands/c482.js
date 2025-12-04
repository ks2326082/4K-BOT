export default {
  name: "c482",
  description: "Auto command c482",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c482")
  }
}
