export default {
  name: "c081",
  description: "Auto command c081",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c081")
  }
}
