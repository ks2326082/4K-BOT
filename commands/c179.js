export default {
  name: "c179",
  description: "Auto command c179",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c179")
  }
}
