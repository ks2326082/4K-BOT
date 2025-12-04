export default {
  name: "c383",
  description: "Auto command c383",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c383")
  }
}
