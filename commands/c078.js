export default {
  name: "c078",
  description: "Auto command c078",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c078")
  }
}
