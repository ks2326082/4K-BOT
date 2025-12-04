export default {
  name: "c219",
  description: "Auto command c219",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c219")
  }
}
