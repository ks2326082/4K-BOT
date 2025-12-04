export default {
  name: "c344",
  description: "Auto command c344",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c344")
  }
}
