export default {
  name: "c305",
  description: "Auto command c305",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c305")
  }
}
