export default {
  name: "c029",
  description: "Auto command c029",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c029")
  }
}
