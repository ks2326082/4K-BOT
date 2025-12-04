export default {
  name: "c063",
  description: "Auto command c063",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c063")
  }
}
