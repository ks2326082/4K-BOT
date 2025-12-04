export default {
  name: "c005",
  description: "Auto command c005",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c005")
  }
}
