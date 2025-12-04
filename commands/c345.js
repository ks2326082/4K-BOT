export default {
  name: "c345",
  description: "Auto command c345",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c345")
  }
}
