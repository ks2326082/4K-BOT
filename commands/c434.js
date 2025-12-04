export default {
  name: "c434",
  description: "Auto command c434",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c434")
  }
}
