export default {
  name: "c066",
  description: "Auto command c066",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c066")
  }
}
