export default {
  name: "c333",
  description: "Auto command c333",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c333")
  }
}
