export default {
  name: "c400",
  description: "Auto command c400",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c400")
  }
}
