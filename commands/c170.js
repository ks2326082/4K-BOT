export default {
  name: "c170",
  description: "Auto command c170",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c170")
  }
}
