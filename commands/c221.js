export default {
  name: "c221",
  description: "Auto command c221",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c221")
  }
}
