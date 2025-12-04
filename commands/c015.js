export default {
  name: "c015",
  description: "Auto command c015",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c015")
  }
}
