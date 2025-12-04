export default {
  name: "c248",
  description: "Auto command c248",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c248")
  }
}
