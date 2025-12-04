export default {
  name: "c173",
  description: "Auto command c173",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c173")
  }
}
