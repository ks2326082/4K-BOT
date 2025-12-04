export default {
  name: "c024",
  description: "Auto command c024",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c024")
  }
}
