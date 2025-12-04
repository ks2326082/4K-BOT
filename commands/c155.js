export default {
  name: "c155",
  description: "Auto command c155",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c155")
  }
}
