export default {
  name: "c363",
  description: "Auto command c363",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c363")
  }
}
