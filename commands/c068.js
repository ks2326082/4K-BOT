export default {
  name: "c068",
  description: "Auto command c068",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c068")
  }
}
