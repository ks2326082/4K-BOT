export default {
  name: "c008",
  description: "Auto command c008",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c008")
  }
}
