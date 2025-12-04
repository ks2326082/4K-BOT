export default {
  name: "c414",
  description: "Auto command c414",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c414")
  }
}
