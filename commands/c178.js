export default {
  name: "c178",
  description: "Auto command c178",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c178")
  }
}
