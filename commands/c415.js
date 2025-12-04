export default {
  name: "c415",
  description: "Auto command c415",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c415")
  }
}
