export default {
  name: "c016",
  description: "Auto command c016",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c016")
  }
}
