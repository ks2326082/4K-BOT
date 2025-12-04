export default {
  name: "c461",
  description: "Auto command c461",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c461")
  }
}
