export default {
  name: "c100",
  description: "Auto command c100",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c100")
  }
}
