export default {
  name: "c121",
  description: "Auto command c121",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c121")
  }
}
