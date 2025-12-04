export default {
  name: "c119",
  description: "Auto command c119",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c119")
  }
}
