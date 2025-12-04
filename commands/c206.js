export default {
  name: "c206",
  description: "Auto command c206",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c206")
  }
}
