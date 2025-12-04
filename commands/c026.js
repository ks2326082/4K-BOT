export default {
  name: "c026",
  description: "Auto command c026",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c026")
  }
}
