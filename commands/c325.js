export default {
  name: "c325",
  description: "Auto command c325",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c325")
  }
}
