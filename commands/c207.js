export default {
  name: "c207",
  description: "Auto command c207",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c207")
  }
}
