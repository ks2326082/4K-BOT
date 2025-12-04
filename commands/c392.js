export default {
  name: "c392",
  description: "Auto command c392",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c392")
  }
}
