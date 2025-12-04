export default {
  name: "c047",
  description: "Auto command c047",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c047")
  }
}
