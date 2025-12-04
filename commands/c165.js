export default {
  name: "c165",
  description: "Auto command c165",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c165")
  }
}
