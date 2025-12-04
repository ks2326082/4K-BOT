export default {
  name: "c286",
  description: "Auto command c286",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c286")
  }
}
