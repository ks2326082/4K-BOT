export default {
  name: "c130",
  description: "Auto command c130",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c130")
  }
}
