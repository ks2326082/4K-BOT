export default {
  name: "c420",
  description: "Auto command c420",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c420")
  }
}
