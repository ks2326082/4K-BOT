export default {
  name: "c134",
  description: "Auto command c134",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c134")
  }
}
