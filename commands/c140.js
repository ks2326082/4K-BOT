export default {
  name: "c140",
  description: "Auto command c140",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c140")
  }
}
