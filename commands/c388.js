export default {
  name: "c388",
  description: "Auto command c388",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c388")
  }
}
