export default {
  name: "c242",
  description: "Auto command c242",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c242")
  }
}
