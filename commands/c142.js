export default {
  name: "c142",
  description: "Auto command c142",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c142")
  }
}
