export default {
  name: "c476",
  description: "Auto command c476",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c476")
  }
}
