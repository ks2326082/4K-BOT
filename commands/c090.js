export default {
  name: "c090",
  description: "Auto command c090",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c090")
  }
}
