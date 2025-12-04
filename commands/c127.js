export default {
  name: "c127",
  description: "Auto command c127",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c127")
  }
}
