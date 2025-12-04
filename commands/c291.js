export default {
  name: "c291",
  description: "Auto command c291",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c291")
  }
}
