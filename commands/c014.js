export default {
  name: "c014",
  description: "Auto command c014",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c014")
  }
}
