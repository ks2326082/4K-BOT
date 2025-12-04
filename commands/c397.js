export default {
  name: "c397",
  description: "Auto command c397",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c397")
  }
}
