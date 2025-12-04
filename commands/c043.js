export default {
  name: "c043",
  description: "Auto command c043",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c043")
  }
}
