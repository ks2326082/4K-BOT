export default {
  name: "c272",
  description: "Auto command c272",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c272")
  }
}
