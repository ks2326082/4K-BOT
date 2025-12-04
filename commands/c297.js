export default {
  name: "c297",
  description: "Auto command c297",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c297")
  }
}
