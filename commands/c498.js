export default {
  name: "c498",
  description: "Auto command c498",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c498")
  }
}
