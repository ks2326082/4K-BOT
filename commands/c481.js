export default {
  name: "c481",
  description: "Auto command c481",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c481")
  }
}
