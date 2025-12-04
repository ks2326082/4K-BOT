export default {
  name: "c210",
  description: "Auto command c210",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c210")
  }
}
