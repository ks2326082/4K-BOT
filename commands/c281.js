export default {
  name: "c281",
  description: "Auto command c281",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c281")
  }
}
