export default {
  name: "c306",
  description: "Auto command c306",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c306")
  }
}
