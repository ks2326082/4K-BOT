export default {
  name: "c301",
  description: "Auto command c301",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c301")
  }
}
