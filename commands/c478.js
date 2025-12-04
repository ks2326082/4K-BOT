export default {
  name: "c478",
  description: "Auto command c478",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c478")
  }
}
