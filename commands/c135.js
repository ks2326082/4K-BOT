export default {
  name: "c135",
  description: "Auto command c135",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c135")
  }
}
