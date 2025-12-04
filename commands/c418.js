export default {
  name: "c418",
  description: "Auto command c418",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c418")
  }
}
