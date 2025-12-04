export default {
  name: "c317",
  description: "Auto command c317",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c317")
  }
}
