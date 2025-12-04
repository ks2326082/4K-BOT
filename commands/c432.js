export default {
  name: "c432",
  description: "Auto command c432",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c432")
  }
}
