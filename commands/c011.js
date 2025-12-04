export default {
  name: "c011",
  description: "Auto command c011",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c011")
  }
}
