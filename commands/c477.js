export default {
  name: "c477",
  description: "Auto command c477",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c477")
  }
}
