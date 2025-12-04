export default {
  name: "c358",
  description: "Auto command c358",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c358")
  }
}
