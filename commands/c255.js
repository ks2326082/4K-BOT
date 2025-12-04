export default {
  name: "c255",
  description: "Auto command c255",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c255")
  }
}
