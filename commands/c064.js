export default {
  name: "c064",
  description: "Auto command c064",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c064")
  }
}
