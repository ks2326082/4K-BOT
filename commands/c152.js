export default {
  name: "c152",
  description: "Auto command c152",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c152")
  }
}
