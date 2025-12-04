export default {
  name: "c351",
  description: "Auto command c351",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c351")
  }
}
