export default {
  name: "c443",
  description: "Auto command c443",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c443")
  }
}
