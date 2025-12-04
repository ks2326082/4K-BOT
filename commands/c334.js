export default {
  name: "c334",
  description: "Auto command c334",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c334")
  }
}
