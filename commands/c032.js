export default {
  name: "c032",
  description: "Auto command c032",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c032")
  }
}
