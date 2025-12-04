export default {
  name: "c033",
  description: "Auto command c033",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c033")
  }
}
