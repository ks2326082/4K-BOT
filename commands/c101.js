export default {
  name: "c101",
  description: "Auto command c101",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c101")
  }
}
