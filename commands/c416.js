export default {
  name: "c416",
  description: "Auto command c416",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c416")
  }
}
