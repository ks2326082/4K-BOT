export default {
  name: "c088",
  description: "Auto command c088",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c088")
  }
}
