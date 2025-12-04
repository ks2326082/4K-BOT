export default {
  name: "c141",
  description: "Auto command c141",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c141")
  }
}
