export default {
  name: "c091",
  description: "Auto command c091",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c091")
  }
}
