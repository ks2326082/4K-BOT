export default {
  name: "c455",
  description: "Auto command c455",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c455")
  }
}
