export default {
  name: "c199",
  description: "Auto command c199",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c199")
  }
}
