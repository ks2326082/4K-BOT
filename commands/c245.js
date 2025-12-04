export default {
  name: "c245",
  description: "Auto command c245",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c245")
  }
}
