export default {
  name: "c422",
  description: "Auto command c422",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c422")
  }
}
