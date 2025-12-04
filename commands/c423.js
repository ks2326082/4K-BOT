export default {
  name: "c423",
  description: "Auto command c423",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c423")
  }
}
