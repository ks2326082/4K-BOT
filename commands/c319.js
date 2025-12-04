export default {
  name: "c319",
  description: "Auto command c319",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c319")
  }
}
