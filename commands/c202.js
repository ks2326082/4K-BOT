export default {
  name: "c202",
  description: "Auto command c202",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c202")
  }
}
