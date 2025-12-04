export default {
  name: "c146",
  description: "Auto command c146",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c146")
  }
}
