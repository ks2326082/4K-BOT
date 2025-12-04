export default {
  name: "c390",
  description: "Auto command c390",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c390")
  }
}
