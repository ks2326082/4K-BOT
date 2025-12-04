export default {
  name: "c150",
  description: "Auto command c150",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c150")
  }
}
