export default {
  name: "c386",
  description: "Auto command c386",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c386")
  }
}
