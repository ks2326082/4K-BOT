export default {
  name: "c062",
  description: "Auto command c062",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c062")
  }
}
