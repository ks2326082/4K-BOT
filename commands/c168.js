export default {
  name: "c168",
  description: "Auto command c168",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c168")
  }
}
