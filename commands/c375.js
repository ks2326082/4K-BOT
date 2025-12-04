export default {
  name: "c375",
  description: "Auto command c375",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c375")
  }
}
