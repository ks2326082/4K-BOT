export default {
  name: "c488",
  description: "Auto command c488",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c488")
  }
}
