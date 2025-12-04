export default {
  name: "c321",
  description: "Auto command c321",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c321")
  }
}
