export default {
  name: "c260",
  description: "Auto command c260",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c260")
  }
}
