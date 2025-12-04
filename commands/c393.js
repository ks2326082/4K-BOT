export default {
  name: "c393",
  description: "Auto command c393",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c393")
  }
}
