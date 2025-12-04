export default {
  name: "c469",
  description: "Auto command c469",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c469")
  }
}
