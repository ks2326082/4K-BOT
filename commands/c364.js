export default {
  name: "c364",
  description: "Auto command c364",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c364")
  }
}
