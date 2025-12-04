export default {
  name: "c215",
  description: "Auto command c215",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c215")
  }
}
