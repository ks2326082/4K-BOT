export default {
  name: "c072",
  description: "Auto command c072",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c072")
  }
}
