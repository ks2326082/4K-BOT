export default {
  name: "c290",
  description: "Auto command c290",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c290")
  }
}
