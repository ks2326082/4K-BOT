export default {
  name: "c362",
  description: "Auto command c362",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c362")
  }
}
