export default {
  name: "c250",
  description: "Auto command c250",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c250")
  }
}
